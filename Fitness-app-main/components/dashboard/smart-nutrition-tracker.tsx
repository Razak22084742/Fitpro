"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Utensils, 
  Droplets, 
  Leaf, 
  Beef, 
  Plus,
  Apple,
  Carrot,
  Fish
} from "lucide-react"

interface SmartNutritionTrackerProps {
  meals: any[]
  userId: string
}

export function SmartNutritionTracker({ meals, userId }: SmartNutritionTrackerProps) {
  const [nutritionData, setNutritionData] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    water: 0,
    vegetables: 0,
    fruits: 0
  })

  useEffect(() => {
    // Calculate nutrition data from meals
    const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories || 0), 0)
    const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein || 0), 0)
    const totalCarbs = meals.reduce((sum, meal) => sum + (meal.carbs || 0), 0)
    const totalFat = meals.reduce((sum, meal) => sum + (meal.fat || 0), 0)

    setNutritionData({
      calories: totalCalories,
      protein: totalProtein,
      carbs: totalCarbs,
      fat: totalFat,
      water: 1200, // Mock water intake
      vegetables: 3, // Mock vegetable servings
      fruits: 2 // Mock fruit servings
    })
  }, [meals])

  const nutritionGoals = [
    {
      name: "Calories",
      current: nutritionData.calories,
      target: 2000,
      icon: Utensils,
      color: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-950"
    },
    {
      name: "Protein",
      current: nutritionData.protein,
      target: 120,
      icon: Beef,
      color: "text-red-500",
      bgColor: "bg-red-50 dark:bg-red-950"
    },
    {
      name: "Water",
      current: nutritionData.water,
      target: 2500,
      icon: Droplets,
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950"
    },
    {
      name: "Vegetables",
      current: nutritionData.vegetables,
      target: 5,
      icon: Leaf,
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950"
    }
  ]

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300">
            <Utensils className="h-5 w-5" />
            Nutrition Tracker
          </CardTitle>
          <Button size="sm" variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Log Meal
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {nutritionGoals.map((goal) => (
          <div key={goal.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-md ${goal.bgColor}`}>
                  <goal.icon className={`h-4 w-4 ${goal.color}`} />
                </div>
                <span className="text-sm font-medium">{goal.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">{goal.current}</span>
                <span className="text-xs text-muted-foreground">/ {goal.target}</span>
              </div>
            </div>
            <Progress 
              value={(goal.current / goal.target) * 100} 
              className="h-2"
            />
          </div>
        ))}
        
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Today's Score</span>
            <Badge variant="secondary">
              {Math.round((nutritionData.calories / 2000) * 100)}%
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center p-2 bg-muted rounded">
              <Apple className="h-4 w-4 mx-auto mb-1 text-green-500" />
              <span>Fruits: {nutritionData.fruits}/3</span>
            </div>
            <div className="text-center p-2 bg-muted rounded">
              <Carrot className="h-4 w-4 mx-auto mb-1 text-orange-500" />
              <span>Veggies: {nutritionData.vegetables}/5</span>
            </div>
            <div className="text-center p-2 bg-muted rounded">
              <Fish className="h-4 w-4 mx-auto mb-1 text-blue-500" />
              <span>Protein: {nutritionData.protein}g</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
