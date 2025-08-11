"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { EnhancedRemindersList } from "@/components/reminders/enhanced-reminders-list"
import { ReminderCalendar } from "@/components/reminders/reminder-calendar"
import { ReminderCategories } from "@/components/reminders/reminder-categories"
import { EmailSetup } from "@/components/profile/email-setup"

export default function RemindersPage() {
  const [reminders, setReminders] = useState([])
  const [userId, setUserId] = useState<string | undefined>()

  useEffect(() => {
    const fetchUserAndReminders = async () => {
      try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()
        
        if (user) {
          setUserId(user.id)
          
          // Fetch user reminders
          const { data: userReminders, error } = await supabase
            .from("reminders")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })

          if (error) {
            console.error("Error fetching reminders:", error)
            return
          }

          setReminders(userReminders || [])
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
      }
    }

    fetchUserAndReminders()
  }, [])

  return (
    <DashboardShell>
      <DashboardHeader heading="Reminders" text="Stay on track with customized alerts" />

      <div className="grid gap-6 md:grid-cols-7">
        <div className="md:col-span-5">
          <EnhancedRemindersList />
        </div>
        <div className="space-y-6 md:col-span-2">
          <ReminderCategories userId={userId} />
          <EmailSetup userId={userId} />
        </div>
      </div>

      <div className="mt-6">
        <ReminderCalendar userId={userId} reminders={reminders} />
      </div>
    </DashboardShell>
  )
}

