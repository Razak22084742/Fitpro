"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, Sun, CloudRain } from "lucide-react"

export function WeatherIntegration() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sun className="h-5 w-5" />
          Weather
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <Cloud className="h-12 w-12 text-blue-500 mx-auto mb-2" />
          <div className="text-2xl font-bold">22°C</div>
          <div className="text-sm text-muted-foreground">Partly Cloudy</div>
          <div className="text-xs text-muted-foreground mt-1">Perfect for outdoor workout!</div>
        </div>
      </CardContent>
    </Card>
  )
}
