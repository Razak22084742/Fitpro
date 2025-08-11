import type { Metadata } from "next"
import Link from "next/link"
import { SignUpForm } from "@/components/auth/signup-form"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { 
  Github, 
  Chrome, 
  Sparkles, 
  Shield, 
  Zap, 
  TrendingUp,
  Users,
  Target,
  Activity,
  Star,
  Award
} from "lucide-react"
import { DynamicTitle } from "@/components/ui/dynamic-title"

export const metadata: Metadata = {
  title: "Sign Up - FitLife Pro",
  description: "Join FitLife Pro and start your fitness journey today",
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 opacity-20 blur-3xl" />
      </div>

      <div className="relative flex min-h-screen">
        {/* Left Side - Hero Section */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-8 py-12 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white">
          <div className="max-w-md mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-yellow-300" />
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  Join the Community
                </Badge>
              </div>
              <DynamicTitle type="signup" />
              <p className="text-lg text-blue-100 leading-relaxed">
                Join thousands of fitness enthusiasts who have transformed their lives with our comprehensive platform.
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Premium Features</h3>
                    <p className="text-sm text-blue-200">Access to advanced workout plans and analytics</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Expert Guidance</h3>
                    <p className="text-sm text-blue-200">Get personalized coaching from certified trainers</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Community Support</h3>
                    <p className="text-sm text-blue-200">Connect with like-minded fitness enthusiasts</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-blue-200">
              <div className="flex items-center space-x-1">
                <Shield className="h-4 w-4" />
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center space-x-1">
                <Zap className="h-4 w-4" />
                <span>Lightning Fast</span>
              </div>
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-4 w-4" />
                <span>Proven Results</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="flex w-full lg:w-1/2 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-md space-y-8">
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <Logo />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Create your account</h2>
                <p className="text-muted-foreground">
                  Join FitLife Pro and start your fitness journey today
                </p>
              </div>
            </div>

            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm dark:bg-slate-900/80">
              <CardHeader className="space-y-1 pb-4">
                <CardTitle className="text-2xl font-semibold">Sign up for free</CardTitle>
                <CardDescription>
                  Create your account to access personalized workout plans and track your progress
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <SignUpForm />
                
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link 
                      href="/login" 
                      className="font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="text-center text-xs text-muted-foreground">
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="underline hover:text-primary">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline hover:text-primary">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

