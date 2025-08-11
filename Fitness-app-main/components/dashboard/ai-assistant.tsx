"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bot, Send, Sparkles } from "lucide-react"

interface AIAssistantProps {
  userId: string
}

export function AIAssistant({ userId }: AIAssistantProps) {
  return (
    <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-purple-600" />
          AI Fitness Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-white dark:bg-gray-900 rounded-lg border">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-purple-500" />
            <span className="text-sm font-medium">Today's Tip</span>
          </div>
          <p className="text-sm text-muted-foreground">
            "Try adding 10 minutes of stretching to your routine to improve flexibility and reduce injury risk."
          </p>
        </div>
        
        <div className="flex gap-2">
          <Input placeholder="Ask me anything about fitness..." className="flex-1" />
          <Button size="sm">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
