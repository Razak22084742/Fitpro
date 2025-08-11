import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { cookies } from "next/headers"

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const supabase = createClient(cookieStore)
    
    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { name, meal_type, calories, protein, carbs, fat, foods } = body

    // Validate required fields
    if (!name || !meal_type || calories === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Insert meal into meals table
    const { data: meal, error: mealError } = await supabase
      .from("meals")
      .insert({
        user_id: user.id,
        name,
        meal_type,
        calories: calories || 0,
        protein: protein || 0,
        carbs: carbs || 0,
        fat: fat || 0,
        date: new Date().toISOString(),
      })
      .select()
      .single()

    if (mealError) {
      console.error("Error inserting meal:", mealError)
      return NextResponse.json({ error: "Failed to create meal" }, { status: 500 })
    }

    // If foods are provided, insert meal_foods relationships
    if (foods && foods.length > 0 && meal) {
      const mealFoods = foods.map((food: any) => ({
        meal_id: meal.id,
        food_id: food.food_id,
        servings: food.servings || 1,
        user_id: user.id
      }))

      const { error: mealFoodsError } = await supabase
        .from("meal_foods")
        .insert(mealFoods)

      if (mealFoodsError) {
        console.error("Error inserting meal foods:", mealFoodsError)
        // Don't fail the entire request if meal_foods insertion fails
      }
    }

    // Insert into nutrition table for daily tracking
    const today = new Date().toISOString().split("T")[0]
    
    // Check if nutrition record exists for today
    const { data: existingNutrition } = await supabase
      .from("nutrition")
      .select("*")
      .eq("user_id", user.id)
      .eq("date", `${today}T00:00:00`)
      .single()

    if (existingNutrition) {
      // Update existing record
      await supabase
        .from("nutrition")
        .update({
          calories: (existingNutrition.calories || 0) + (calories || 0),
          protein: (existingNutrition.protein || 0) + (protein || 0),
          carbs: (existingNutrition.carbs || 0) + (carbs || 0),
          fat: (existingNutrition.fat || 0) + (fat || 0),
        })
        .eq("id", existingNutrition.id)
    } else {
      // Create new record
      await supabase
        .from("nutrition")
        .insert({
          user_id: user.id,
          date: `${today}T00:00:00`,
          calories: calories || 0,
          protein: protein || 0,
          carbs: carbs || 0,
          fat: fat || 0,
        })
    }

    return NextResponse.json({ 
      success: true, 
      meal,
      message: "Meal logged successfully" 
    })

  } catch (error) {
    console.error("Error in log-meal API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
