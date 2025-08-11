"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Activity, 
  Flame, 
  Footprints, 
  Target, 
  TrendingUp, 
  Zap,
  Calendar,
  Clock
} from "lucide-react"

interface ModernDashboardStatsProps {
  stats: {
    totalWorkouts: number
    totalCalories: number
    totalSteps: number
    currentStreak: number
    weeklyProgress: number
    nutritionScore: number
    goalCompletion: number
  }
  profile: any
  userId: string
}

export function ModernDashboardStats({ stats, profile, userId }: ModernDashboardStatsProps) {
  const [realTimeData, setRealTimeData] = useState({
    currentCalories: 0,
    currentSteps: 0,
    activeMinutes: 0,
    heartRate: 0
  })

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        currentCalories: prev.currentCalories + Math.floor(Math.random() * 5),
        currentSteps: prev.currentSteps + Math.floor(Math.random() * 10),
        activeMinutes: prev.activeMinutes + 1,
        heartRate: 60 + Math.floor(Math.random() * 40)
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const statCards = [
    {
      title: "Today's Calories",
      value: `${realTimeData.currentCalories}`,
      target: "2,000",
      icon: Flame,
      color: "text-red-500",
      bgColor: "bg-red-50 dark:bg-red-950",
      progress: (realTimeData.currentCalories / 2000) * 100
    },
    {
      title: "Steps Today",
      value: `${realTimeData.currentSteps.toLocaleString()}`,
      target: "10,000",
      icon: Footprints,
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950",
      progress: (realTimeData.currentSteps / 10000) * 100
    },
    {
      title: "Active Minutes",
      value: `${realTimeData.activeMinutes}`,
      target: "30",
      icon: Activity,
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950",
      progress: (realTimeData.activeMinutes / 30) * 100
    },
    {
      title: "Current Streak",
      value: `${stats.currentStreak}`,
      target: "days",
      icon: Zap,
      color: "text-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-950",
      progress: Math.min((stats.currentStreak / 7) * 100, 100)
    }
  ]

  return (
    <>
      {statCards.map((stat, index) => (
        <Card key={stat.title} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl font-bold">{stat.value}</div>
              <Badge variant="secondary" className="text-xs">
                / {stat.target}
              </Badge>
            </div>
            <Progress 
              value={stat.progress} 
              className="h-2"
            />
            <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
              <span>{Math.round(stat.progress)}% complete</span>
              <span>{stat.target}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  )
}
