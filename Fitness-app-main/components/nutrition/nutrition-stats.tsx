"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface NutritionStatsProps {
  userId: string | undefined
}

export function NutritionStats({ userId }: NutritionStatsProps) {
  // Initialize with 0 values
  const [nutritionData, setNutritionData] = useState({
    calories: {
      consumed: 0,
      goal: 2300,
    },
    macros: {
      protein: {
        consumed: 0,
        goal: 120,
      },
      carbs: {
        consumed: 0,
        goal: 250,
      },
      fat: {
        consumed: 0,
        goal: 80,
      },
    },
    water: {
      consumed: 0,
      goal: 2.5,
    },
  })
  const [loading, setLoading] = useState(true)

  // Fetch real nutrition data from database
  useEffect(() => {
    if (!userId) return

    const fetchNutritionData = async () => {
      try {
        const supabase = createClient()
        const startOfDay = new Date(); startOfDay.setHours(0,0,0,0)
        const endOfDay = new Date(); endOfDay.setHours(23,59,59,999)
        
        // Fetch today's meals
        const { data: meals, error: mealsError } = await supabase
          .from("meals")
          .select("*")
          .eq("user_id", userId)
          .gte("date", startOfDay.toISOString())
          .lte("date", endOfDay.toISOString())

        if (mealsError) {
          console.error("Error fetching meals:", mealsError)
          return
        }

        // Fetch user's nutrition goals
        const { data: nutritionGoals, error: goalsError } = await supabase
          .from("nutrition_goals")
          .select("calories, protein, carbs, fat")
          .eq("user_id", userId)
          .single()

        if (goalsError && goalsError.code !== 'PGRST116') {
          console.error("Error fetching nutrition goals:", goalsError)
        }

        // Calculate consumed nutrients from meals
        let totalCalories = 0
        let totalProtein = 0
        let totalCarbs = 0
        let totalFat = 0

        if (meals && meals.length > 0) {
          meals.forEach(meal => {
            totalCalories += meal.calories || 0
            totalProtein += meal.protein || 0
            totalCarbs += meal.carbs || 0
            totalFat += meal.fat || 0
          })
        }

        // Fetch water intake
        const { data: waterIntake, error: waterError } = await supabase
          .from("water_tracking")
          .select("amount, date")
          .eq("user_id", userId)
          .gte("date", startOfDay.toISOString())
          .lte("date", endOfDay.toISOString())

        if (waterError) {
          console.error("Error fetching water intake:", waterError)
        }

        const totalWater = waterIntake?.reduce((sum, record) => sum + (record.amount || 0), 0) || 0

        // Use goals from database or default values
        const goals = nutritionGoals
          ? {
              daily_calories: nutritionGoals.calories ?? 2300,
              daily_protein: nutritionGoals.protein ?? 120,
              daily_carbs: nutritionGoals.carbs ?? 250,
              daily_fat: nutritionGoals.fat ?? 80,
              daily_water: 2.5,
            }
          : {
              daily_calories: 2300,
              daily_protein: 120,
              daily_carbs: 250,
              daily_fat: 80,
              daily_water: 2.5,
            }

      setNutritionData({
        calories: {
            consumed: totalCalories,
            goal: goals.daily_calories || 2300,
        },
        macros: {
          protein: {
              consumed: totalProtein,
              goal: goals.daily_protein || 120,
          },
          carbs: {
              consumed: totalCarbs,
              goal: goals.daily_carbs || 250,
          },
          fat: {
              consumed: totalFat,
              goal: goals.daily_fat || 80,
            },
        },
        water: {
            consumed: totalWater,
            goal: goals.daily_water || 2.5,
          },
        })
      } catch (error) {
        console.error("Error fetching nutrition data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchNutritionData()
  }, [userId])

  if (loading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Today&apos;s Nutrition</CardTitle>
          <Button
            asChild
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Link href="/nutrition/log-meal">
              <Plus className="mr-1 h-4 w-4" /> Log Meal
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Today&apos;s Nutrition</CardTitle>
        <Button
          asChild
          size="sm"
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          <Link href="/nutrition/log-meal">
            <Plus className="mr-1 h-4 w-4" /> Log Meal
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Daily Calories</h3>
            <span className="text-sm text-muted-foreground">
              {nutritionData.calories.consumed.toLocaleString()} of {nutritionData.calories.goal.toLocaleString()} goal
            </span>
          </div>
          <Progress 
            value={nutritionData.calories.goal > 0 ? (nutritionData.calories.consumed / nutritionData.calories.goal) * 100 : 0} 
            className="h-2.5" 
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-sm">Protein</h3>
              <span className="text-xs text-muted-foreground">
                {nutritionData.macros.protein.consumed}g / {nutritionData.macros.protein.goal}g
              </span>
            </div>
            <Progress
              value={nutritionData.macros.protein.goal > 0 ? (nutritionData.macros.protein.consumed / nutritionData.macros.protein.goal) * 100 : 0} 
              className="h-2 bg-blue-100 dark:bg-blue-950" 
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-sm">Carbs</h3>
              <span className="text-xs text-muted-foreground">
                {nutritionData.macros.carbs.consumed}g / {nutritionData.macros.carbs.goal}g
              </span>
            </div>
            <Progress
              value={nutritionData.macros.carbs.goal > 0 ? (nutritionData.macros.carbs.consumed / nutritionData.macros.carbs.goal) * 100 : 0} 
              className="h-2 bg-green-100 dark:bg-green-950" 
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-sm">Fat</h3>
              <span className="text-xs text-muted-foreground">
                {nutritionData.macros.fat.consumed}g / {nutritionData.macros.fat.goal}g
              </span>
            </div>
            <Progress
              value={nutritionData.macros.fat.goal > 0 ? (nutritionData.macros.fat.consumed / nutritionData.macros.fat.goal) * 100 : 0} 
              className="h-2 bg-yellow-100 dark:bg-yellow-950" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Water Intake</h3>
            <span className="text-sm text-muted-foreground">
              {nutritionData.water.consumed.toFixed(1)}L of {nutritionData.water.goal}L goal
            </span>
          </div>
          <Progress 
            value={nutritionData.water.goal > 0 ? (nutritionData.water.consumed / nutritionData.water.goal) * 100 : 0} 
            className="h-2.5 bg-blue-100 dark:bg-blue-950" 
          />
        </div>
      </CardContent>
    </Card>
  )
}

