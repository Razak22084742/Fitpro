'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Crown, 
  Zap, 
  BarChart, 
  Dumbbell, 
  Utensils, 
  MessageSquare, 
  Video, 
  Award,
  ArrowRight,
  Star,
  CheckCircle,
  Sparkles,
  Home,
  RefreshCcw
} from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function TestError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Test section error:', error)
  }, [error])

  const premiumFeatures = [
    {
      icon: BarChart,
      title: "Advanced Analytics",
      description: "Detailed insights into your fitness progress with AI-powered recommendations"
    },
    {
      icon: Dumbbell,
      title: "Custom Workout Plans",
      description: "AI-generated personalized training programs for your specific goals"
    },
    {
      icon: Utensils,
      title: "Nutrition Meal Planning",
      description: "Optimized meal plans with macro calculations and grocery lists"
    },
    {
      icon: MessageSquare,
      title: "AI Fitness Assistant",
      description: "24/7 personalized coaching and real-time form analysis"
    }
  ]

  const testimonials = [
    {
      name: "Michael T.",
      role: "Fitness Enthusiast",
      content: "The premium features are incredible. I can track everything in detail!",
      rating: 5
    },
    {
      name: "Jennifer L.",
      role: "Health Coach",
      content: "My clients love the advanced tracking. It makes coaching so much easier.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-full blur-xl opacity-30 animate-pulse" />
              <div className="relative bg-gradient-to-r from-primary to-blue-600 rounded-full p-4">
                <Crown className="h-12 w-12 text-white" />
              </div>
            </div>
          </div>
          
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            <Sparkles className="h-3 w-3 mr-1" />
            Premium Features Available
          </Badge>
          
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl mb-6">
            Unlock Premium
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent"> Features</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            This feature requires premium access. Upgrade now to access advanced analytics, 
            AI-powered recommendations, and personalized fitness coaching.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white px-8 py-3 text-lg font-semibold">
              <Crown className="h-5 w-5 mr-2" />
              Upgrade to Premium
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" onClick={reset}>
              Try Again
            </Button>
          </div>
        </div>

        {/* Premium Features Grid */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              Premium Features That Transform Your Fitness
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get access to cutting-edge AI technology and personalized coaching
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {premiumFeatures.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-primary/20 hover:border-primary/40">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-muted/30 rounded-lg p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
              Loved by Fitness Enthusiasts
            </h2>
            <p className="text-muted-foreground">
              Join thousands of users who have transformed their fitness
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="relative">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
            Choose Your Premium Plan
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start your premium journey today
          </p>
          
          <div className="grid gap-8 md:grid-cols-2 max-w-2xl mx-auto">
            {/* Monthly Plan */}
            <Card className="relative border-2 border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Premium Monthly</CardTitle>
                <div className="text-4xl font-bold text-primary">$9.99</div>
                <CardDescription>per month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">{feature.title}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6" size="lg">
                  Start Monthly Plan
                </Button>
              </CardContent>
            </Card>

            {/* Annual Plan */}
            <Card className="relative border-2 border-primary bg-primary/5">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">
                  <Zap className="h-3 w-3 mr-1" />
                  Best Value
                </Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Premium Annual</CardTitle>
                <div className="text-4xl font-bold text-primary">$99.99</div>
                <CardDescription>per year (Save $19.89)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm">{feature.title}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90" size="lg">
                  Start Annual Plan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
} 