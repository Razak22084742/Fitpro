"use client"

import { useState, useRef, useEffect } from "react"
import { Calendar, Clock, Volume2, VolumeX, Plus, MoreHorizontal, Trash2, Edit, AlarmCheck } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"
import { createClient } from "@/lib/supabase/client"

interface Reminder {
  id: string
  title: string
  description?: string
  date: Date
  time: string
  category: "workout" | "nutrition" | "progress" | "rest" | "general"
  enabled: boolean
  recurring?: "daily" | "weekly" | "monthly" | "none"
  sound?: "default" | "gentle" | "energetic" | "none"
}

export function EnhancedRemindersList() {
  const { toast } = useToast()
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [loading, setLoading] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    fetchUserReminders()
  }, [])

  const fetchUserReminders = async () => {
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      const { data: userReminders, error } = await supabase
        .from("reminders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching reminders:", error)
        toast({
          title: "Error",
          description: "Failed to load reminders",
          variant: "destructive",
        })
        return
      }

      // Transform database reminders to component format
      const transformedReminders = userReminders?.map(reminder => ({
        id: reminder.id,
        title: reminder.title,
        description: reminder.description,
        date: new Date(reminder.created_at),
        time: reminder.time_of_day || "09:00",
        category: reminder.reminder_type as any || "general",
        enabled: reminder.active,
        recurring: "daily", // Default to daily for now
        sound: "default",
      })) || []

      setReminders(transformedReminders)
    } catch (error) {
      console.error("Error fetching reminders:", error)
    } finally {
      setLoading(false)
    }
  }

  const createReminder = async (reminderData: Omit<Reminder, 'id'>) => {
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      const { data, error } = await supabase
        .from("reminders")
        .insert({
          user_id: user.id,
          title: reminderData.title,
          description: reminderData.description,
          reminder_type: reminderData.category,
          time_of_day: reminderData.time,
          active: reminderData.enabled,
        })
        .select()
        .single()

      if (error) {
        console.error("Error creating reminder:", error)
        toast({
          title: "Error",
          description: "Failed to create reminder",
          variant: "destructive",
        })
        return
      }

      // Add to local state
      const newReminder = {
        ...reminderData,
        id: data.id,
      }
      setReminders(prev => [newReminder, ...prev])

      // Send email notification if enabled
      if (reminderData.enabled) {
        await sendEmailNotification(user.id, 'reminder_created', {
          title: reminderData.title,
          time: reminderData.time,
          category: reminderData.category
        })
      }

      toast({
        title: "Success",
        description: "Reminder created successfully",
      })
    } catch (error) {
      console.error("Error creating reminder:", error)
    }
  }

  const sendEmailNotification = async (userId: string, eventType: string, eventData: any) => {
    try {
      const response = await fetch('/api/notifications/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          eventType,
          eventData,
        }),
      })

      if (!response.ok) {
        console.error('Failed to send email notification')
      }
    } catch (error) {
      console.error('Error sending email notification:', error)
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "workout":
        return "bg-blue-500"
      case "nutrition":
        return "bg-green-500"
      case "progress":
        return "bg-purple-500"
      case "rest":
        return "bg-amber-500"
      default:
        return "bg-gray-500"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "workout":
        return "💪"
      case "nutrition":
        return "🥗"
      case "progress":
        return "📊"
      case "rest":
        return "😴"
      default:
        return "🔔"
    }
  }

  const getRecurringText = (recurring?: string) => {
    switch (recurring) {
      case "daily":
        return "Daily"
      case "weekly":
        return "Weekly"
      case "monthly":
        return "Monthly"
      default:
        return "Once"
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  const toggleReminderStatus = async (id: string) => {
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      const reminder = reminders.find(r => r.id === id)
      if (!reminder) return

      const newStatus = !reminder.enabled

      const { error } = await supabase
        .from("reminders")
        .update({ active: newStatus })
        .eq("id", id)
        .eq("user_id", user.id)

      if (error) {
        console.error("Error updating reminder:", error)
        toast({
          title: "Error",
          description: "Failed to update reminder",
          variant: "destructive",
        })
        return
      }

      // Update local state
      setReminders(prev => prev.map(r => 
        r.id === id ? { ...r, enabled: newStatus } : r
      ))

      toast({
        title: "Success",
        description: `Reminder ${newStatus ? 'enabled' : 'disabled'}`,
      })
    } catch (error) {
      console.error("Error toggling reminder:", error)
    }
  }

  const deleteReminder = async (id: string) => {
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) return

      const { error } = await supabase
        .from("reminders")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id)

      if (error) {
        console.error("Error deleting reminder:", error)
        toast({
          title: "Error",
          description: "Failed to delete reminder",
          variant: "destructive",
        })
        return
      }

      // Remove from local state
      setReminders(prev => prev.filter(r => r.id !== id))

      toast({
        title: "Success",
        description: "Reminder deleted successfully",
      })
    } catch (error) {
      console.error("Error deleting reminder:", error)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    playSound("toggle")
  }

  const playSound = (type: "toggle" | "delete" | "test") => {
    if (isMuted || !audioRef.current) return

    const sounds = {
      toggle: "/sounds/toggle.mp3",
      delete: "/sounds/delete.mp3",
      test: "/sounds/test.mp3",
    }

    if (audioRef.current.src !== sounds[type]) {
      audioRef.current.src = sounds[type]
    }

    audioRef.current.play().catch(console.error)
  }

  const testReminderSound = (sound: string) => {
    if (isMuted) return

    const soundUrls = {
      default: "/sounds/default.mp3",
      gentle: "/sounds/gentle.mp3",
      energetic: "/sounds/energetic.mp3",
    }

    if (audioRef.current) {
      audioRef.current.src = soundUrls[sound as keyof typeof soundUrls] || soundUrls.default
      audioRef.current.play().catch(console.error)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h3 className="text-lg font-semibold">Your Reminders</h3>
          <Badge variant="secondary">{reminders.length}</Badge>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleMute}
            className="flex items-center space-x-2"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{isMuted ? "Unmute" : "Mute"}</span>
          </Button>
          <Button
            size="sm"
            onClick={() => createReminder({
              title: "New Reminder",
              description: "Add description here",
              date: new Date(),
              time: "09:00",
              category: "general",
              enabled: true,
              recurring: "daily",
              sound: "default",
            })}
            className="flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Reminder</span>
          </Button>
        </div>
      </div>

      {reminders.length === 0 ? (
        <Card className="text-center py-8">
          <CardContent>
            <div className="text-muted-foreground">
              <AlarmCheck className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No reminders yet</p>
              <p className="text-sm">Create your first reminder to stay on track</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        reminders.map((reminder) => (
          <Card key={reminder.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-lg ${getCategoryColor(reminder.category)}`}>
                    {getCategoryIcon(reminder.category)}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base">{reminder.title}</CardTitle>
                    {reminder.description && (
                      <CardDescription className="mt-1">{reminder.description}</CardDescription>
                    )}
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => testReminderSound(reminder.sound || "default")}>
                      <Volume2 className="h-4 w-4 mr-2" />
                      Test Sound
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => deleteReminder(reminder.id)}
                      className="text-red-600"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="pb-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{formatDate(reminder.date)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{reminder.time}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {getRecurringText(reminder.recurring)}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">Sound</span>
                  <Switch
                    checked={reminder.enabled}
                    onCheckedChange={() => toggleReminderStatus(reminder.id)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}

      <audio ref={audioRef} preload="auto" />
    </div>
  )
}

