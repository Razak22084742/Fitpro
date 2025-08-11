"use client"

import React, { useState, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CreditCard, 
  CheckCircle2,
  Shield,
  Lock,
  Zap,
  Crown,
  Star,
  ArrowRight,
  Sparkles,
  Loader2,
  AlertCircle
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

// Initialize Stripe (replace with your publishable key)
const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY 
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
      iconColor: '#6772e5',
    },
    invalid: {
      color: '#9e2146',
    },
  },
}

interface Plan {
  id: string
  name: string
  price: number
  interval: 'month' | 'year'
  features: string[]
  popular?: boolean
  savings?: string
}

const plans: Plan[] = [
  {
    id: 'monthly',
    name: 'Premium Monthly',
    price: 9.99,
    interval: 'month',
    features: [
      'Advanced Analytics Dashboard',
      'AI-Powered Workout Plans',
      'Nutrition Meal Planning',
      '24/7 AI Fitness Assistant',
      'Premium Video Library',
      'Advanced Achievements'
    ]
  },
  {
    id: 'yearly',
    name: 'Premium Annual',
    price: 99.99,
    interval: 'year',
    popular: true,
    savings: 'Save $19.89',
    features: [
      'Everything in Monthly',
      'Priority Support',
      'Exclusive Content',
      'Advanced Form Analysis',
      'Custom Challenges',
      'Progress Insights'
    ]
  }
]

interface PaymentFormProps {
  selectedPlan: Plan
  onSuccess: (plan: Plan) => void
  onCancel: () => void
}

function PaymentForm({ selectedPlan, onSuccess, onCancel }: PaymentFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsProcessing(true)
    setError(null)

    try {
      // Create payment intent on the server
      const response = await fetch('/api/stripe/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          planId: selectedPlan.id,
          amount: selectedPlan.price,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create payment intent')
      }

      const { clientSecret } = await response.json()

      // Confirm the payment with Stripe
      const { error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      })

      if (confirmError) {
        setError(confirmError.message || 'Payment failed')
        toast.error('Payment failed. Please try again.')
        return
      }

      toast.success('Payment successful! Welcome to Premium!')
      onSuccess(selectedPlan)
    } catch (err) {
      console.error('Payment error:', err)
      setError('An unexpected error occurred')
      toast.error('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4" />
          <span>Your payment is secured by Stripe</span>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Card Information</label>
          <div className="relative">
            <CardElement 
              options={CARD_ELEMENT_OPTIONS}
              className="p-4 border border-input rounded-md bg-background"
            />
            <div className="absolute top-3 right-3">
              <Lock className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <span className="text-sm text-destructive">{error}</span>
          </div>
        )}

        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted-foreground">Plan</span>
            <span className="font-medium">{selectedPlan.name}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted-foreground">Amount</span>
            <span className="font-medium">${selectedPlan.price}</span>
          </div>
          {selectedPlan.savings && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Savings</span>
              <Badge variant="secondary" className="text-green-600 bg-green-100">
                {selectedPlan.savings}
              </Badge>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isProcessing}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={!stripe || isProcessing}
          className="flex-1 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90"
        >
          {isProcessing ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Crown className="h-4 w-4 mr-2" />
              Upgrade to Premium
            </>
          )}
        </Button>
      </div>
    </form>
  )
}

interface ModernStripePaymentProps {
  onSuccess: (plan: Plan) => void
  onCancel: () => void
}

export function ModernStripePayment({ onSuccess, onCancel }: ModernStripePaymentProps) {
  const [selectedPlan, setSelectedPlan] = useState<Plan>(plans[1]) // Default to yearly
  const [step, setStep] = useState<'plan' | 'payment'>('plan')

  const handlePlanSelect = (plan: Plan) => {
    setSelectedPlan(plan)
    setStep('payment')
  }

  const handlePaymentSuccess = (plan: Plan) => {
    onSuccess(plan)
  }

  const handleBackToPlans = () => {
    setStep('plan')
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {step === 'plan' ? (
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-full blur-xl opacity-30 animate-pulse" />
                <div className="relative bg-gradient-to-r from-primary to-blue-600 rounded-full p-4">
                  <Crown className="h-12 w-12 text-white" />
                </div>
              </div>
            </div>
            
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Sparkles className="h-3 w-3 mr-1" />
              Choose Your Plan
            </Badge>
            
            <h1 className="text-4xl font-bold tracking-tight">
              Unlock Premium
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent"> Features</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan for your fitness journey and start transforming your life today.
            </p>
          </div>

          {/* Plan Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <Card 
                key={plan.id}
                className={cn(
                  "relative cursor-pointer transition-all duration-300 hover:shadow-lg",
                  plan.popular && "border-primary bg-primary/5"
                )}
                onClick={() => handlePlanSelect(plan)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      <Zap className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold text-primary">
                    ${plan.price}
                    <span className="text-lg text-muted-foreground">/{plan.interval}</span>
                  </div>
                  {plan.savings && (
                    <CardDescription className="text-green-600 font-medium">
                      {plan.savings}
                    </CardDescription>
                  )}
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90"
                    onClick={() => handlePlanSelect(plan)}
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Choose Plan
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>30-Day Money Back</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <Button
              variant="ghost"
              onClick={handleBackToPlans}
              className="mb-4"
            >
              ← Back to Plans
            </Button>
            
            <h2 className="text-3xl font-bold mb-2">Complete Your Purchase</h2>
            <p className="text-muted-foreground">
              You're just one step away from unlocking premium features!
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Payment Information
              </CardTitle>
              <CardDescription>
                Enter your card details to complete the upgrade
              </CardDescription>
            </CardHeader>
                         <CardContent>
               {stripePromise ? (
                 <Elements stripe={stripePromise}>
                   <PaymentForm
                     selectedPlan={selectedPlan}
                     onSuccess={handlePaymentSuccess}
                     onCancel={onCancel}
                   />
                 </Elements>
               ) : (
                 <div className="text-center py-8">
                   <div className="text-muted-foreground mb-4">
                     <AlertCircle className="h-12 w-12 mx-auto mb-4" />
                     <h3 className="text-lg font-semibold mb-2">Stripe Not Configured</h3>
                     <p className="text-sm">
                       Please add your Stripe publishable key to the environment variables to enable payments.
                     </p>
                   </div>
                   <Button variant="outline" onClick={onCancel}>
                     Go Back
                   </Button>
                 </div>
               )}
             </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
