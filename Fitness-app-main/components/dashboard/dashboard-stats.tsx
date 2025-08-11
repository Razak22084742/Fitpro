"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, Flame, Heart, Trophy, Utensils, BookOpen, Bike, CalendarCheck, ArrowUp, ArrowDown, Zap } from "lucide-react"
import { CountUp } from "@/components/ui/count-up"
import { createClient } from "@/lib/supabase/client"

interface DashboardStatsProps {
  profile?: any
}

export function DashboardStats({ profile }: DashboardStatsProps) {
  const [calorieProgress, setCalorieProgress] = useState(0)
  const [heartRate, setHeartRate] = useState(0)
  const [workoutsCompleted, setWorkoutsCompleted] = useState(0)
  const [workoutStreak, setWorkoutStreak] = useState(0)
  const [achievementCount, setAchievementCount] = useState(0)
  const [steps, setSteps] = useState(0)
  const [proteinIntake, setProteinIntake] = useState(0)
  const [waterIntake, setWaterIntake] = useState(0)
  const [calories, setCalories] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUserData() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      try {
        // Fetch user's actual data
        const { data: profileData } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single()

        // Fetch workouts count
        const { count: workoutsCount } = await supabase
          .from("workouts")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id)

        // Fetch achievements count
        const { count: achievementsCount } = await supabase
          .from("achievements")
          .select("*", { count: "exact", head: true })
          .eq("user_id", user.id)

        // Fetch today's nutrition data
        const today = new Date().toISOString().split("T")[0]
        const { data: todayNutrition } = await supabase
          .from("nutrition")
          .select("*")
          .eq("user_id", user.id)
          .gte("date", `${today}T00:00:00`)
          .lte("date", `${today}T23:59:59`)

        // Calculate totals from nutrition data
        let totalCalories = 0
        let totalProtein = 0
        let totalCarbs = 0
        let totalFat = 0

        if (todayNutrition) {
          todayNutrition.forEach(meal => {
            totalCalories += meal.calories || 0
            totalProtein += meal.protein || 0
            totalCarbs += meal.carbs || 0
            totalFat += meal.fat || 0
          })
        }

        // Set actual user data
        setWorkoutsCompleted(workoutsCount || 0)
        setAchievementCount(achievementsCount || 0)
        setSteps(profileData?.steps || 0)
        setCalories(totalCalories)
        setProteinIntake(totalProtein)
        
        // Calculate calorie progress (assuming 2000 daily goal)
        const dailyGoal = 2000
        const progress = dailyGoal > 0 ? Math.min(100, Math.round((totalCalories / dailyGoal) * 100)) : 0
        setCalorieProgress(progress)

        // Calculate workout streak (simplified - would need more complex logic in production)
        setWorkoutStreak(profileData?.workout_streak || 0)

        // Set water intake from profile or default to 0
        setWaterIntake(profileData?.water_intake || 0)

        // Heart rate would come from device integration - set to 0 for now
        setHeartRate(0)

      } catch (error) {
        console.error("Error fetching user data:", error)
        // Keep all values at 0 if there's an error
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [])

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="pb-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <>
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-100 dark:border-blue-800 shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-2px] group">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="flex items-center text-blue-700 dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
              <Dumbbell className="mr-2 h-5 w-5" /> Workouts
            </CardTitle>
            <div className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
              <CountUp value={workoutsCompleted} duration={2} />
            </div>
          </div>
          <CardDescription>
            <span className="font-medium">{workoutStreak} day</span> streak
            {workoutStreak > 0 && (
            <Badge variant="outline" className="ml-2 bg-blue-100 dark:bg-blue-900">
                <ArrowUp className="h-3 w-3 mr-1 text-green-600" /> Active
            </Badge>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 text-sm mt-2">
            <div className="flex items-center">
              <CalendarCheck className="h-4 w-4 mr-1 text-blue-600 dark:text-blue-400" />
              <span>Total: {workoutsCompleted}</span>
            </div>
            <div className="flex items-center">
              <Zap className="h-4 w-4 mr-1 text-amber-600 dark:text-amber-400" />
              <span>{Math.round(workoutsCompleted * 45)} mins</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-red-50 to-amber-50 dark:from-red-950 dark:to-amber-950 border-red-100 dark:border-red-800 shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-2px] group">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="flex items-center text-red-700 dark:text-red-400 group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors">
              <Flame className="mr-2 h-5 w-5" /> Calories
            </CardTitle>
            <div className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
              <CountUp value={calorieProgress} duration={1.5} />%
            </div>
              </div>
          <CardDescription>
            <span className="font-medium">
              <CountUp value={calories} duration={1.5} />
            </span> consumed today
            <Badge variant="outline" className="ml-2 bg-red-100 dark:bg-red-900">
              <ArrowDown className="h-3 w-3 mr-1 text-amber-600" /> {Math.round(100-calorieProgress)}%
            </Badge>
          </CardDescription>
            </CardHeader>
        <CardContent>
          <Progress value={calorieProgress} className="h-2 bg-red-100 dark:bg-red-900/50" />
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-red-800 dark:text-red-300">Goal: 2,000</span>
            <span className="text-muted-foreground">Today: {calories}</span>
          </div>
            </CardContent>
          </Card>

      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-green-100 dark:border-green-800 shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-2px] group">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="flex items-center text-green-700 dark:text-green-400 group-hover:text-green-600 dark:group-hover:text-green-300 transition-colors">
              <Trophy className="mr-2 h-5 w-5" /> Achievements
            </CardTitle>
            <div className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
              <CountUp value={achievementCount} duration={1} />
            </div>
          </div>
          <CardDescription>
            <span className="font-medium">{achievementCount}</span> earned
            {achievementCount > 0 && (
            <Badge variant="outline" className="ml-2 bg-green-100 dark:bg-green-900">
                <ArrowUp className="h-3 w-3 mr-1 text-green-600" /> {achievementCount * 25} points
            </Badge>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 text-sm mt-2">
            <div className="flex items-center">
              <BookOpen className="h-4 w-4 mr-1 text-green-600 dark:text-green-400" />
              <span>Level {Math.floor(achievementCount / 5) + 1}</span>
            </div>
            <div className="flex items-center">
              <Trophy className="h-4 w-4 mr-1 text-amber-600 dark:text-amber-400" />
              <span>{achievementCount * 25} points</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-purple-100 dark:border-purple-800 shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-2px] group">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="flex items-center text-purple-700 dark:text-purple-400 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
              <Heart className="mr-2 h-5 w-5" /> Health
            </CardTitle>
            <div className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
              <CountUp value={steps} duration={2} />
            </div>
          </div>
          <CardDescription>
            <span className="font-medium">
              <CountUp value={steps} duration={2} />
            </span> steps today
            {heartRate > 0 && (
            <div className="inline-flex items-center ml-2 text-xs font-medium rounded-full px-2 py-0.5 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
              {heartRate} bpm
            </div>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 text-sm mt-2">
            <div className="flex items-center">
              <Utensils className="h-4 w-4 mr-1 text-purple-600 dark:text-purple-400" />
              <span>Protein: {proteinIntake}g</span>
            </div>
            <div className="flex items-center">
              <Bike className="h-4 w-4 mr-1 text-indigo-600 dark:text-indigo-400" />
              <span>Water: {(waterIntake / 1000).toFixed(1)}L</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

