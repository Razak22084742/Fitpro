"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function SupabaseTest() {
  const [testResult, setTestResult] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)

  const testSupabaseConnection = async () => {
    setIsLoading(true)
    setTestResult("Testing connection...")

    try {
      const supabase = createClient()
      
      // Test basic connection
      const { data, error } = await supabase.auth.getSession()
      
      if (error) {
        setTestResult(`❌ Connection failed: ${error.message}`)
      } else {
        setTestResult(`✅ Connection successful! Session: ${data.session ? 'Active' : 'None'}`)
      }
    } catch (error) {
      setTestResult(`❌ Exception: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  const testOAuthProviders = async () => {
    setIsLoading(true)
    setTestResult("Testing OAuth providers...")

    try {
      const supabase = createClient()
      
      // Test Google OAuth
      const { data: googleData, error: googleError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })
      
      if (googleError) {
        setTestResult(`❌ Google OAuth error: ${googleError.message}`)
      } else {
        setTestResult(`✅ Google OAuth configured! URL: ${googleData.url}`)
      }
    } catch (error) {
      setTestResult(`❌ OAuth test exception: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Supabase Configuration Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Environment Variables:
          </p>
          <div className="text-xs bg-gray-100 p-2 rounded">
            <div>URL: {process.env.NEXT_PUBLIC_SUPABASE_URL || 'Not set'}</div>
            <div>Key: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Set' : 'Not set'}</div>
          </div>
        </div>
        
        <div className="space-y-2">
          <Button 
            onClick={testSupabaseConnection} 
            disabled={isLoading}
            className="w-full"
          >
            Test Basic Connection
          </Button>
          
          <Button 
            onClick={testOAuthProviders} 
            disabled={isLoading}
            variant="outline"
            className="w-full"
          >
            Test OAuth Providers
          </Button>
        </div>
        
        {testResult && (
          <div className="p-3 bg-gray-50 rounded text-sm">
            {testResult}
          </div>
        )}
      </CardContent>
    </Card>
  )
} 