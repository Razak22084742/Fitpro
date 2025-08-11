import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { Button } from "@/components/ui/button"
import { ProgressChart } from "@/components/progress/progress-chart"
import { ProgressEntries } from "@/components/progress/progress-entries"
import { ProgressStats } from "@/components/progress/progress-stats"
import { ProgressPhotos } from "@/components/progress/progress-photos"
import { MeasurementTracker } from "@/components/progress/measurement-tracker"
import { Plus, TrendingUp, Camera, Award, Calendar, ChevronRight, LineChart, BarChart, Clipboard, Target, Activity, Heart, Scale, Zap } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Progress Tracking - FitLife Pro",
  description: "Track your fitness progress with advanced analytics",
}

export default async function ProgressPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Fetch user-specific progress data
  const { data: progressEntries } = await supabase
    .from("progress")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .limit(20)

  // Fetch body measurements
  const { data: measurements } = await supabase
    .from("body_measurements")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .limit(10)

  // Fetch progress photos
  const { data: photos } = await supabase
    .from("progress_photos")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .limit(10)

  // Fetch milestones
  const { data: milestones } = await supabase
    .from("progress_milestones")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  // Calculate progress statistics
  const latestEntry = progressEntries?.[0]
  const previousEntry = progressEntries?.[1]
  
  const progressStats = {
    totalEntries: progressEntries?.length || 0,
    weightChange: latestEntry && previousEntry ? latestEntry.weight - previousEntry.weight : 0,
    bodyFatChange: latestEntry && previousEntry ? latestEntry.body_fat - previousEntry.body_fat : 0,
    currentWeight: latestEntry?.weight || 0,
    currentBodyFat: latestEntry?.body_fat || 0,
    streakDays: calculateStreakDays(progressEntries),
    averageWeightLoss: calculateAverageWeightLoss(progressEntries),
    consistencyScore: calculateConsistencyScore(progressEntries)
  }

  return (
    <DashboardShell className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-blue-950">
      {/* Modern Hero Section */}
      <div className="relative mb-8 overflow-hidden rounded-xl group">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pexels-mart-production-8033081.jpg-DmcgeiJlmH97MiajYAtGCryKSsVsb4.jpeg"
            alt="Person tracking fitness progress"
            fill
            className="object-cover brightness-[0.6] transition-transform duration-700 group-hover:scale-105"
            priority
          />
        </div>
        <div className="relative z-10 p-12 text-white">
          <div className="max-w-4xl">
            <div className="mb-6">
              <h1 className="text-4xl font-bold mb-3 drop-shadow-md">Track Your Progress</h1>
              <p className="text-xl max-w-2xl drop-shadow-md">
                Monitor your fitness journey with advanced analytics, visual tracking, and personalized insights
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold">{progressStats.totalEntries}</div>
                <div className="text-sm opacity-90">Total Entries</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold">{progressStats.streakDays}</div>
                <div className="text-sm opacity-90">Day Streak</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold">{progressStats.consistencyScore}%</div>
                <div className="text-sm opacity-90">Consistency</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl font-bold">{progressStats.weightChange > 0 ? "+" : ""}{progressStats.weightChange.toFixed(1)}kg</div>
                <div className="text-sm opacity-90">Weight Change</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 border-0 text-white shadow-lg"
              >
                <Link href="/progress/new">
                  <Plus className="mr-2 h-5 w-5" /> New Entry
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="backdrop-blur-md bg-white/30 text-white border-white/40 hover:bg-white/40 hover:text-white shadow-lg"
              >
                <Link href="/progress/analytics">
                  <LineChart className="mr-2 h-5 w-5" /> View Analytics
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid grid-cols-4 mb-8 w-full max-w-md mx-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
          <TabsTrigger value="photos">Photos</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          {/* Progress Overview Cards */}
          <div className="grid gap-6 md:grid-cols-4">
            <Card className="transform transition-all hover:scale-105 hover:shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-100 dark:border-blue-800">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-blue-700 dark:text-blue-400">
                  <TrendingUp className="mr-2 h-5 w-5" /> Body Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Current Weight</span>
                    <span className="font-bold">{progressStats.currentWeight}kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Body Fat</span>
                    <span className="font-bold">{progressStats.currentBodyFat}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Change</span>
                    <span className={cn("font-bold", progressStats.weightChange > 0 ? "text-red-500" : "text-green-500")}>
                      {progressStats.weightChange > 0 ? "+" : ""}{progressStats.weightChange.toFixed(1)}kg
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href="/progress/metrics" className="text-sm text-blue-600 dark:text-blue-400 flex items-center">
                  View details <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardFooter>
            </Card>

            <Card className="transform transition-all hover:scale-105 hover:shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-purple-100 dark:border-purple-800">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-purple-700 dark:text-purple-400">
                  <Camera className="mr-2 h-5 w-5" /> Visual Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Photos</span>
                    <span className="font-bold">{photos?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Last Photo</span>
                    <span className="text-xs text-muted-foreground">
                      {photos?.[0] ? new Date(photos[0].date).toLocaleDateString() : "None"}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href="/progress/photos" className="text-sm text-purple-600 dark:text-purple-400 flex items-center">
                  View photos <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardFooter>
            </Card>

            <Card className="transform transition-all hover:scale-105 hover:shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950 border-amber-100 dark:border-amber-800">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-amber-700 dark:text-amber-400">
                  <Award className="mr-2 h-5 w-5" /> Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Total</span>
                    <span className="font-bold">{milestones?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Achieved</span>
                    <span className="font-bold">{milestones?.filter(m => m.achieved).length || 0}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href="/progress/milestones" className="text-sm text-amber-600 dark:text-amber-400 flex items-center">
                  View milestones <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardFooter>
            </Card>

            <Card className="transform transition-all hover:scale-105 hover:shadow-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-green-100 dark:border-green-800">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-green-700 dark:text-green-400">
                  <Activity className="mr-2 h-5 w-5" /> Consistency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Score</span>
                    <span className="font-bold">{progressStats.consistencyScore}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Streak</span>
                    <span className="font-bold">{progressStats.streakDays} days</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href="/progress/consistency" className="text-sm text-green-600 dark:text-green-400 flex items-center">
                  View streaks <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardFooter>
            </Card>
          </div>

          {/* Charts and Analytics */}
          <div className="grid gap-6 md:grid-cols-7">
            <div className="space-y-6 md:col-span-5">
              <Card className="overflow-hidden shadow-md border-blue-100 dark:border-blue-800">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 pb-2">
                  <CardTitle className="flex items-center">
                    <BarChart className="mr-2 h-5 w-5 text-blue-600" /> Progress Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <ProgressChart userId={user.id} />
                </CardContent>
              </Card>
              
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="overflow-hidden shadow-md border-purple-100 dark:border-purple-800">
                  <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 pb-2">
                    <CardTitle className="flex items-center">
                      <Camera className="mr-2 h-5 w-5 text-purple-600" /> Recent Photos
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ProgressPhotos userId={user.id} />
                  </CardContent>
                </Card>
                
                <Card className="overflow-hidden shadow-md border-green-100 dark:border-green-800">
                  <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 pb-2">
                    <CardTitle className="flex items-center">
                      <Scale className="mr-2 h-5 w-5 text-green-600" /> Measurements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <MeasurementTracker userId={user.id} />
                  </CardContent>
                </Card>
              </div>
              
              <Card className="overflow-hidden shadow-md border-slate-100 dark:border-slate-800">
                <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 pb-2">
                  <CardTitle className="flex items-center">
                    <Clipboard className="mr-2 h-5 w-5 text-slate-600" /> Recent Entries
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <ProgressEntries entries={progressEntries || []} />
                </CardContent>
              </Card>
            </div>
            
            <div className="md:col-span-2">
              <Card className="sticky top-24 overflow-hidden shadow-md border-blue-100 dark:border-blue-800">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 pb-2">
                  <CardTitle className="flex items-center">
                    <LineChart className="mr-2 h-5 w-5 text-blue-600" /> Progress Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <ProgressStats userId={user.id} entries={progressEntries || []} />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="metrics">
          <div className="text-center p-16 border rounded-xl">
            <h3 className="text-xl font-medium mb-2">Detailed Metrics View</h3>
            <p className="text-muted-foreground mb-4">This section will display detailed metrics tracking.</p>
            <Button asChild>
              <Link href="/progress/metrics">Go to Metrics</Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="photos">
          <div className="text-center p-16 border rounded-xl">
            <h3 className="text-xl font-medium mb-2">Progress Photos Gallery</h3>
            <p className="text-muted-foreground mb-4">This section will display your progress photo gallery.</p>
            <Button asChild>
              <Link href="/progress/photos">View Photo Gallery</Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="history">
          <div className="text-center p-16 border rounded-xl">
            <h3 className="text-xl font-medium mb-2">Complete Progress History</h3>
            <p className="text-muted-foreground mb-4">This section will display your complete progress history.</p>
            <Button asChild>
              <Link href="/progress/history">View Full History</Link>
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}

// Helper functions
function calculateStreakDays(entries: any[]): number {
  if (!entries || entries.length === 0) return 0
  
  let streak = 0
  const today = new Date()
  const oneDay = 24 * 60 * 60 * 1000

  for (let i = 0; i < entries.length; i++) {
    const entryDate = new Date(entries[i].date)
    const diffDays = Math.round(Math.abs((today.getTime() - entryDate.getTime()) / oneDay))
    
    if (diffDays === streak) {
      streak++
    } else {
      break
    }
  }
  
  return streak
}

function calculateAverageWeightLoss(entries: any[]): number {
  if (!entries || entries.length < 2) return 0
  
  let totalLoss = 0
  let count = 0
  
  for (let i = 1; i < entries.length; i++) {
    const loss = entries[i-1].weight - entries[i].weight
    if (loss > 0) {
      totalLoss += loss
      count++
    }
  }
  
  return count > 0 ? totalLoss / count : 0
}

function calculateConsistencyScore(entries: any[]): number {
  if (!entries || entries.length === 0) return 0
  
  // Calculate consistency based on regular entries
  const totalDays = 30 // Last 30 days
  const entryDays = entries.filter(entry => {
    const entryDate = new Date(entry.date)
    const daysAgo = (Date.now() - entryDate.getTime()) / (1000 * 60 * 60 * 24)
    return daysAgo <= totalDays
  }).length
  
  return Math.round((entryDays / totalDays) * 100)
}

