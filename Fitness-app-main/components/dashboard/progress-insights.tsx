"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Target, Calendar } from "lucide-react"

interface ProgressInsightsProps {
  progress: any[]
  userId: string
}

export function ProgressInsights({ progress, userId }: ProgressInsightsProps) {
  if (!progress || progress.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Progress Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No progress data yet</h3>
            <p className="text-muted-foreground">
              Start tracking your progress to see insights and trends
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const latestEntry = progress[0]
  const previousEntry = progress[1]

  const weightChange = previousEntry ? latestEntry.weight - previousEntry.weight : 0
  const bodyFatChange = previousEntry ? latestEntry.body_fat - previousEntry.body_fat : 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Progress Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Weight</span>
              <Badge variant={weightChange > 0 ? "destructive" : "default"}>
                {weightChange > 0 ? "+" : ""}{weightChange.toFixed(1)}kg
              </Badge>
            </div>
            <div className="text-2xl font-bold">{latestEntry.weight}kg</div>
          </div>
          
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Body Fat</span>
              <Badge variant={bodyFatChange > 0 ? "destructive" : "default"}>
                {bodyFatChange > 0 ? "+" : ""}{bodyFatChange.toFixed(1)}%
              </Badge>
            </div>
            <div className="text-2xl font-bold">{latestEntry.body_fat}%</div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg">
          <div>
            <div className="text-sm font-medium">Last Updated</div>
            <div className="text-xs text-muted-foreground">
              {new Date(latestEntry.date).toLocaleDateString()}
            </div>
          </div>
          <Calendar className="h-8 w-8 text-primary" />
        </div>
      </CardContent>
    </Card>
  )
}
