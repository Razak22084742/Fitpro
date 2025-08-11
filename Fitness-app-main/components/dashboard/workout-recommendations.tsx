"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, Clock, Flame, Target } from "lucide-react"

interface WorkoutRecommendationsProps {
  userStats: any
  profile: any
  userId: string
}

export function WorkoutRecommendations({ userStats, profile, userId }: WorkoutRecommendationsProps) {
  const recommendations = [
    {
      name: "Cardio Blast",
      duration: "30 min",
      calories: "250-300",
      difficulty: "Beginner",
      focus: "Cardio",
      description: "High-energy cardio workout to boost your metabolism"
    },
    {
      name: "Strength Training",
      duration: "45 min", 
      calories: "200-250",
      difficulty: "Intermediate",
      focus: "Strength",
      description: "Build muscle and increase your metabolic rate"
    },
    {
      name: "HIIT Circuit",
      duration: "25 min",
      calories: "300-350", 
      difficulty: "Advanced",
      focus: "Cardio + Strength",
      description: "Intense intervals for maximum calorie burn"
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Dumbbell className="h-5 w-5" />
          Recommended Workouts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((workout, index) => (
          <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium">{workout.name}</h4>
                <p className="text-sm text-muted-foreground">{workout.description}</p>
              </div>
              <Badge variant="outline">{workout.difficulty}</Badge>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{workout.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Flame className="h-4 w-4" />
                <span>{workout.calories} cal</span>
              </div>
              <div className="flex items-center gap-1">
                <Target className="h-4 w-4" />
                <span>{workout.focus}</span>
              </div>
            </div>
            
            <Button size="sm" className="w-full">
              Start Workout
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
