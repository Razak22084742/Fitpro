"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Activity, 
  Utensils, 
  Dumbbell, 
  Clock, 
  Flame,
  Plus
} from "lucide-react"

interface ActivityItem {
  id: string
  type: 'workout' | 'meal' | 'progress'
  title: string
  description: string
  time: string
  calories?: number
  duration?: number
  icon: any
  color: string
}

interface RealTimeActivityFeedProps {
  workouts: any[]
  meals: any[]
  userId: string
}

export function RealTimeActivityFeed({ workouts, meals, userId }: RealTimeActivityFeedProps) {
  const [activities, setActivities] = useState<ActivityItem[]>([])

  useEffect(() => {
    // Format activities from props
    const formattedActivities: ActivityItem[] = []

    // Add workouts
    workouts?.forEach(workout => {
      formattedActivities.push({
        id: workout.id,
        type: 'workout',
        title: workout.name,
        description: `Completed ${workout.duration || 0} min workout`,
        time: new Date(workout.date).toLocaleTimeString(),
        calories: workout.calories_burned,
        duration: workout.duration,
        icon: Dumbbell,
        color: 'text-blue-500'
      })
    })

    // Add meals
    meals?.forEach(meal => {
      formattedActivities.push({
        id: meal.id,
        type: 'meal',
        title: meal.name,
        description: `${meal.calories || 0} calories • ${meal.meal_type}`,
        time: new Date(meal.date).toLocaleTimeString(),
        calories: meal.calories,
        icon: Utensils,
        color: 'text-green-500'
      })
    })

    // Sort by date and take most recent 10
    const sortedActivities = formattedActivities
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
      .slice(0, 10)

    setActivities(sortedActivities)
  }, [workouts, meals])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'workout':
        return <Dumbbell className="h-4 w-4" />
      case 'meal':
        return <Utensils className="h-4 w-4" />
      case 'progress':
        return <Activity className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Recent Activity
          </CardTitle>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Log Activity
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {activities.map((activity) => (
            <div key={activity.id} className="p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-start space-x-4">
                <div className={`p-2 rounded-full bg-muted ${activity.color}`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium truncate">
                      {activity.title}
                    </h4>
                    <span className="text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {activity.description}
                  </p>
                  {activity.calories && (
                    <div className="flex items-center gap-2 mt-2">
                      <Flame className="h-3 w-3 text-orange-500" />
                      <span className="text-xs text-muted-foreground">
                        {activity.calories} calories
                      </span>
                      {activity.duration && (
                        <>
                          <Clock className="h-3 w-3 text-blue-500" />
                          <span className="text-xs text-muted-foreground">
                            {activity.duration} min
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {activities.length === 0 && (
          <div className="p-8 text-center">
            <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No recent activity</h3>
            <p className="text-muted-foreground mb-4">
              Start your fitness journey by logging your first workout or meal
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Log Your First Activity
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
