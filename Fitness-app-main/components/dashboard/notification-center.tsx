"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, CheckCircle, AlertCircle, Info } from "lucide-react"

interface NotificationCenterProps {
  notifications: any[]
}

export function NotificationCenter({ notifications }: NotificationCenterProps) {
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="relative">
      <Badge variant="secondary" className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center">
        {unreadCount}
      </Badge>
      <Bell className="h-6 w-6 text-muted-foreground" />
    </div>
  )
}
