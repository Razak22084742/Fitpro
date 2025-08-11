"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ModernSearchButton } from "@/components/modern-search-button"
import Link from "next/link"
import Image from "next/image"
import { 
  Dumbbell, 
  Utensils, 
  LineChart, 
  Users, 
  FileText, 
  Info, 
  ArrowRight, 
  Clock,
  Bookmark
} from "lucide-react"

// Mock search results for demonstration
const mockWorkouts = [
  { id: 1, title: "Full Body Strength", type: "Strength", duration: "45 min", level: "Intermediate", equipment: "Dumbbells, Bench", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { id: 2, title: "HIIT Cardio Blast", type: "Cardio", duration: "30 min", level: "Advanced", equipment: "None", image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { id: 3, title: "Core Strengthening", type: "Core", duration: "20 min", level: "Beginner", equipment: "Mat", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
];

const mockNutrition = [
  { id: 1, title: "High Protein Breakfast", type: "Breakfast", calories: 350, protein: "25g", carbs: "30g", fat: "15g", image: "https://images.unsplash.com/photo-1494859802809-d069c3b71a8a?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { id: 2, title: "Post-Workout Smoothie", type: "Drink", calories: 280, protein: "20g", carbs: "35g", fat: "8g", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { id: 3, title: "Lean Chicken Salad", type: "Lunch", calories: 420, protein: "35g", carbs: "25g", fat: "18g", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
];

const mockFeatures = [
  { id: 1, title: "AI Workout Generator", description: "Get personalized workout plans based on your goals and fitness level", category: "AI", icon: Dumbbell },
  { id: 2, title: "Progress Tracking", description: "Track your fitness journey with detailed analytics and insights", category: "Analytics", icon: LineChart },
  { id: 3, title: "Community Challenges", description: "Join fitness challenges and compete with friends", category: "Social", icon: Users },
];

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [results, setResults] = useState({
    workouts: mockWorkouts,
    nutrition: mockNutrition,
    features: mockFeatures
  })

  useEffect(() => {
    if (query) {
      setIsLoading(true)
      // Simulate search delay
      setTimeout(() => {
        setIsLoading(false)
      }, 1000)
    }
  }, [query])

  const totalResults = results.workouts.length + results.nutrition.length + results.features.length

  const filteredResults = {
    workouts: results.workouts.filter(item => 
      activeTab === 'all' || activeTab === 'workouts'
    ),
    nutrition: results.nutrition.filter(item => 
      activeTab === 'all' || activeTab === 'nutrition'
    ),
    features: results.features.filter(item => 
      activeTab === 'all' || activeTab === 'features'
    )
  }
  
  return (
    <div className="container py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Search Results</h1>
          <p className="text-muted-foreground">
            {isLoading 
              ? "Searching..." 
              : query 
                ? `Found ${totalResults} results for "${query}"` 
                : "Browse all content"
            }
          </p>
        </div>
        
        <ModernSearchButton 
          defaultValue={query} 
          placeholder="Search workouts, nutrition, features..." 
          className="md:max-w-md" 
        />
      </div>
      
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All ({totalResults})</TabsTrigger>
            <TabsTrigger value="workouts">Workouts ({results.workouts.length})</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition ({results.nutrition.length})</TabsTrigger>
            <TabsTrigger value="features">Features ({results.features.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* Workouts Section */}
            {filteredResults.workouts.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Dumbbell className="h-5 w-5" />
                  Workouts
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredResults.workouts.map((workout) => (
                    <Card key={workout.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-video relative">
                        <Image
                          src={workout.image}
                          alt={workout.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <CardTitle className="text-lg mb-2">{workout.title}</CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">{workout.type}</Badge>
                          <Badge variant="outline">{workout.level}</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {workout.duration}
                          </div>
                          <div className="flex items-center gap-2">
                            <Dumbbell className="h-4 w-4" />
                            {workout.equipment}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Nutrition Section */}
            {filteredResults.nutrition.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Utensils className="h-5 w-5" />
                  Nutrition
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredResults.nutrition.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-video relative">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">{item.type}</Badge>
                          <Badge variant="outline">{item.calories} cal</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <div>Protein: {item.protein}</div>
                          <div>Carbs: {item.carbs}</div>
                          <div>Fat: {item.fat}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Features Section */}
            {filteredResults.features.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Features
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredResults.features.map((feature) => (
                    <Card key={feature.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <feature.icon className="h-5 w-5 text-primary" />
                          </div>
                          <Badge variant="outline">{feature.category}</Badge>
                        </div>
                        <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="workouts" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredResults.workouts.map((workout) => (
                <Card key={workout.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video relative">
                    <Image
                      src={workout.image}
                      alt={workout.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <CardTitle className="text-lg mb-2">{workout.title}</CardTitle>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{workout.type}</Badge>
                      <Badge variant="outline">{workout.level}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {workout.duration}
                      </div>
                      <div className="flex items-center gap-2">
                        <Dumbbell className="h-4 w-4" />
                        {workout.equipment}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredResults.nutrition.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video relative">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{item.type}</Badge>
                      <Badge variant="outline">{item.calories} cal</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div>Protein: {item.protein}</div>
                      <div>Carbs: {item.carbs}</div>
                      <div>Fat: {item.fat}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="features" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredResults.features.map((feature) => (
                <Card key={feature.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <feature.icon className="h-5 w-5 text-primary" />
                      </div>
                      <Badge variant="outline">{feature.category}</Badge>
                    </div>
                    <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
} 