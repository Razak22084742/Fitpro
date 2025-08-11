"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Activity, Scale, Thermometer } from "lucide-react"

interface HealthMetricsProps {
  profile: any
  userId: string
}

export function HealthMetrics({ profile, userId }: HealthMetricsProps) {
  const metrics = [
    {
      name: "BMI",
      value: profile?.weight && profile?.height ? 
        ((profile.weight / Math.pow(profile.height / 100, 2)).toFixed(1)) : "N/A",
      unit: "",
      icon: Scale,
      color: "text-blue-500"
    },
    {
      name: "Activity Level",
      value: profile?.activity_level || "Beginner",
      unit: "",
      icon: Activity,
      color: "text-green-500"
    },
    {
      name: "Resting HR",
      value: "72",
      unit: "bpm",
      icon: Heart,
      color: "text-red-500"
    },
    {
      name: "Body Temp",
      value: "36.8",
      unit: "°C",
      icon: Thermometer,
      color: "text-orange-500"
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5" />
          Health Metrics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric) => (
            <div key={metric.name} className="p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
                <span className="text-sm font-medium">{metric.name}</span>
              </div>
              <div className="text-xl font-bold">
                {metric.value} {metric.unit}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
