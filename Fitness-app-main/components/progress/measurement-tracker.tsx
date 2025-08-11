"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Ruler, ExternalLink, Loader2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"

interface MeasurementTrackerProps {
  userId: string | undefined
}

interface Measurement {
  chest: number
  waist: number
  hips: number
  arms: number
  thighs: number
  date: string
}

export function MeasurementTracker({ userId }: MeasurementTrackerProps) {
  // Initial state with "00" values as requested
  const [measurements, setMeasurements] = useState({
    chest: { current: "00", previous: "00" },
    waist: { current: "00", previous: "00" },
    hips: { current: "00", previous: "00" },
    arms: { current: "00", previous: "00" },
    thighs: { current: "00", previous: "00" },
  });

  const [loading, setLoading] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Function to calculate change between current and previous measurements
  const calculateChange = (current: number, previous: number) => {
    if (previous === 0) return { value: "0.0", isPositive: false, percentage: "0.0" };
    
    const change = current - previous;
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change > 0,
      percentage: ((Math.abs(change) / previous) * 100).toFixed(1),
    };
  };

  // Fetch user measurements from Supabase
  useEffect(() => {
    async function fetchMeasurements() {
      if (!userId) return;

      try {
        const supabase = createClient();
        
        // Fetch user's body measurements, ordered by date
        const { data: measurementsData, error } = await supabase
          .from("body_measurements")
          .select("*")
          .eq("user_id", userId)
          .order("date", { ascending: false })
          .limit(2); // Get latest 2 measurements

        if (error) {
          console.error("Error fetching measurements:", error);
          return;
        }

        if (measurementsData && measurementsData.length > 0) {
          const latest = measurementsData[0];
          const previous = measurementsData[1];

          // Update measurements with real data
          setMeasurements({
            chest: { 
              current: latest.chest || 0, 
              previous: previous?.chest || 0 
            },
            waist: { 
              current: latest.waist || 0, 
              previous: previous?.waist || 0 
            },
            hips: { 
              current: latest.hips || 0, 
              previous: previous?.hips || 0 
            },
            arms: { 
              current: latest.arms || 0, 
              previous: previous?.arms || 0 
            },
            thighs: { 
              current: latest.thighs || 0, 
              previous: previous?.thighs || 0 
            },
          });

          setDataLoaded(true);
        }
      } catch (error) {
        console.error("Error fetching measurements:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMeasurements();
  }, [userId]);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Body Measurements</CardTitle>
            <Ruler className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Body Measurements</CardTitle>
          <Ruler className="h-5 w-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(measurements).map(([part, { current, previous }]) => {
          // Only calculate changes when we have real data
          const hasRealData = dataLoaded && typeof current === 'number' && typeof previous === 'number';
          const change = hasRealData ? calculateChange(current, previous) : { value: "0.0", isPositive: false, percentage: "0.0" };
          
          return (
            <div key={part} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="capitalize">{part}</span>
                <span className="text-sm font-medium">
                  {hasRealData ? `${current}"` : current}
                </span>
              </div>
              <Progress 
                value={hasRealData ? Math.min((current / Math.max(previous, 1)) * 100, 100) : 0} 
                className="h-2" 
              />
              <p className="text-xs text-muted-foreground">
                {hasRealData 
                  ? `${change.isPositive ? "+" : "-"}${change.value}" (${change.percentage}%) from last measurement`
                  : "No previous data"
                }
              </p>
            </div>
          );
        })}
        
        {!dataLoaded && (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-3">No measurements recorded yet</p>
            <Button 
              asChild 
              size="sm" 
              className="w-full"
            >
              <Link href="/progress/new">
                Add First Measurement
              </Link>
            </Button>
          </div>
        )}
        
        {dataLoaded && (
          <Button 
            asChild 
            variant="outline" 
            size="sm" 
            className="w-full mt-4"
          >
            <Link href="/progress/metrics">
              View Details <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

