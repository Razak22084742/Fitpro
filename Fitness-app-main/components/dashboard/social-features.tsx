"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Trophy, MessageCircle } from "lucide-react"

interface SocialFeaturesProps {
  userId: string
}

export function SocialFeatures({ userId }: SocialFeaturesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Community
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-500" />
            <span className="text-sm">Weekly Challenge</span>
          </div>
          <span className="text-xs text-muted-foreground">3 days left</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-blue-500" />
            <span className="text-sm">Group Chat</span>
          </div>
          <span className="text-xs text-muted-foreground">12 new</span>
        </div>
      </CardContent>
    </Card>
  )
}
