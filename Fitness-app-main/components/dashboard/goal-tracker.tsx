"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Target, Calendar, Plus, CheckCircle } from "lucide-react"

interface GoalTrackerProps {
  goals: any[]
  userId: string
}

export function GoalTracker({ goals, userId }: GoalTrackerProps) {
  if (!goals || goals.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No goals set</h3>
            <p className="text-muted-foreground mb-4">
              Set your first fitness goal to start tracking progress
            </p>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Set Goal
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Goals
          </CardTitle>
          <Button size="sm" variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Goal
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.map((goal) => (
          <div key={goal.id} className="p-4 border rounded-lg">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium">{goal.title}</h4>
                <p className="text-sm text-muted-foreground">{goal.description}</p>
              </div>
              <Badge variant={goal.completed ? "default" : "secondary"}>
                {goal.completed ? "Completed" : "In Progress"}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <span>{goal.current_value || 0} / {goal.target_value}</span>
              </div>
              <Progress 
                value={((goal.current_value || 0) / goal.target_value) * 100} 
                className="h-2"
              />
            </div>
            
            {goal.due_date && (
              <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Due: {new Date(goal.due_date).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
