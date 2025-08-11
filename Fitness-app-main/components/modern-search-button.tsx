"use client"

import { useState, FormEvent, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  X, 
  ArrowRight, 
  Clock, 
  Dumbbell, 
  Utensils, 
  Mic,
  MicOff,
  Sparkles,
  TrendingUp,
  Zap,
  Star,
  Target,
  Heart,
  Activity
} from "lucide-react"
import { cn } from "@/lib/utils"

// Search categories with icons and colors
const SEARCH_CATEGORIES = [
  { id: 'workouts', name: 'Workouts', icon: Dumbbell, color: 'bg-blue-500' },
  { id: 'nutrition', name: 'Nutrition', icon: Utensils, color: 'bg-green-500' },
  { id: 'progress', name: 'Progress', icon: Activity, color: 'bg-purple-500' },
  { id: 'premium', name: 'Premium', icon: Star, color: 'bg-yellow-500' },
  { id: 'ai-assistant', name: 'AI Assistant', icon: Sparkles, color: 'bg-pink-500' },
  { id: 'community', name: 'Community', icon: Heart, color: 'bg-red-500' }
]

// Popular searches with trending indicators
const POPULAR_SEARCHES = [
  { term: "HIIT workouts", trending: true },
  { term: "protein recipes", trending: false },
  { term: "weight loss tips", trending: true },
  { term: "strength training", trending: false },
  { term: "meal planning", trending: true },
  { term: "yoga for beginners", trending: false }
]

interface ModernSearchButtonProps {
  placeholder?: string
  className?: string
  defaultValue?: string
  variant?: 'default' | 'compact' | 'expanded'
  size?: 'sm' | 'md' | 'lg'
}

export function ModernSearchButton({ 
  placeholder = "Search workouts, nutrition, features...", 
  className = "", 
  defaultValue = "",
  variant = 'default',
  size = 'md'
}: ModernSearchButtonProps) {
  const [searchTerm, setSearchTerm] = useState(defaultValue)
  const [isFocused, setIsFocused] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const router = useRouter()
  const searchBarRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load recent searches from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('recentSearches')
    if (stored) {
      try {
        setRecentSearches(JSON.parse(stored))
      } catch (e) {
        console.error("Error parsing recent searches:", e)
        setRecentSearches([])
      }
    }
  }, [])

  // Handle clicks outside the search bar
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target as Node)) {
        setIsFocused(false)
        setIsExpanded(false)
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey && event.key === 'k') {
        event.preventDefault()
        setIsExpanded(true)
        inputRef.current?.focus()
      }
      if (event.key === 'Escape') {
        setIsFocused(false)
        setIsExpanded(false)
      }
    }
    
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    if (!searchTerm.trim()) return

    // Save search to recent searches
    if (searchTerm.trim() && !recentSearches.includes(searchTerm.trim())) {
      const updatedSearches = [searchTerm.trim(), ...recentSearches].slice(0, 5)
      setRecentSearches(updatedSearches)
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches))
    }

    // Navigate to search results page
    const query = selectedCategory 
      ? `${searchTerm.trim()} category:${selectedCategory}`
      : searchTerm.trim()
    
    router.push(`/search?q=${encodeURIComponent(query)}`)
    setIsFocused(false)
    setIsExpanded(false)
  }

  const clearSearch = () => {
    setSearchTerm("")
    setSelectedCategory(null)
    inputRef.current?.focus()
  }

  const handleSelectSearch = (term: string) => {
    setSearchTerm(term)
    router.push(`/search?q=${encodeURIComponent(term)}`)
    setIsFocused(false)
    setIsExpanded(false)
  }

  const clearRecentSearches = (e: React.MouseEvent) => {
    e.stopPropagation()
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  const toggleVoiceSearch = () => {
    setIsListening(!isListening)
    // Here you would implement actual voice recognition
    if (!isListening) {
      console.log('Starting voice recognition...')
    } else {
      console.log('Stopping voice recognition...')
    }
  }

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId)
  }

  // Compact variant - just a search button
  if (variant === 'compact') {
    return (
      <Button
        variant="outline"
        size="icon"
        className={cn(
          "relative group transition-all duration-300 hover:scale-105",
          size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10',
          className
        )}
        onClick={() => setIsExpanded(true)}
      >
        <Search className={cn(
          "transition-all duration-300",
          size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'
        )} />
      </Button>
    )
  }

  return (
    <div ref={searchBarRef} className={cn("relative", className)}>
      {/* Expanded search modal */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setIsExpanded(false)} />
      )}

      {isExpanded && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 w-full max-w-2xl z-50">
          <Card className="shadow-2xl border-0 bg-background/95 backdrop-blur-md">
            <CardContent className="p-4">
              <form onSubmit={handleSearch} className="relative">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      ref={inputRef}
                      type="search"
                      placeholder={placeholder}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onFocus={() => setIsFocused(true)}
                      className="pl-10 pr-20 h-12 text-lg border-0 bg-transparent focus-visible:ring-0"
                    />
                  </div>
                  
                  <div className="flex items-center gap-1">
                    {searchTerm && (
                      <Button 
                        type="button" 
                        size="icon" 
                        variant="ghost" 
                        className="h-10 w-10 hover:bg-muted/50"
                        onClick={clearSearch}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                    
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className={cn(
                        "h-10 w-10 transition-all duration-300",
                        isListening ? "bg-red-500 text-white hover:bg-red-600" : "hover:bg-muted/50"
                      )}
                      onClick={toggleVoiceSearch}
                    >
                      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </Button>
                    
                    <Button 
                      type="submit" 
                      size="icon" 
                      className="h-10 w-10 bg-primary hover:bg-primary/90"
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </form>

              {/* Enhanced suggestions */}
              {isFocused && (
                <div className="mt-4 space-y-4">
                  {/* Categories */}
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Quick Categories
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {SEARCH_CATEGORIES.map((category) => (
                        <div
                          key={category.id}
                          className={cn(
                            "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105",
                            selectedCategory === category.id 
                              ? "bg-primary/10 border border-primary/20" 
                              : "hover:bg-muted/50"
                          )}
                          onClick={() => handleCategorySelect(category.id)}
                        >
                          <div className={cn("p-1.5 rounded-md", category.color)}>
                            <category.icon className="h-3 w-3 text-white" />
                          </div>
                          <div className="text-sm font-medium">{category.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Searches */}
                  {recentSearches.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Recent Searches
                        </h4>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 px-2 text-xs"
                          onClick={clearRecentSearches}
                        >
                          Clear All
                        </Button>
                      </div>
                      <div className="space-y-1">
                        {recentSearches.map((term, i) => (
                          <div 
                            key={`recent-${i}`}
                            className="flex items-center gap-2 px-2 py-1.5 hover:bg-muted rounded-md cursor-pointer text-sm group"
                            onClick={() => handleSelectSearch(term)}
                          >
                            <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                            <span className="flex-grow truncate">{term}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Popular Searches */}
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Popular Searches
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((item, i) => (
                        <Badge
                          key={`popular-${i}`}
                          variant="secondary"
                          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                          onClick={() => handleSelectSearch(item.term)}
                        >
                          {item.trending && <Zap className="h-3 w-3 mr-1" />}
                          {item.term}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Search Actions */}
                  {searchTerm.length > 0 && (
                    <div className="pt-2 border-t">
                      <Button
                        className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                        onClick={handleSearch}
                      >
                        <Search className="h-4 w-4 mr-2" />
                        Search for "{searchTerm}"
                        {selectedCategory && (
                          <Badge variant="secondary" className="ml-2">
                            {SEARCH_CATEGORIES.find(c => c.id === selectedCategory)?.name}
                          </Badge>
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Default search bar (when not expanded) */}
      {!isExpanded && (
        <div className="relative">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Input
              type="search"
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsFocused(true)}
              className={cn(
                "pr-20 transition-all duration-300",
                size === 'sm' ? 'h-8' : size === 'lg' ? 'h-12' : 'h-10'
              )}
            />
            
            <div className="absolute right-1 flex items-center gap-1">
              {searchTerm && (
                <Button 
                  type="button" 
                  size="icon" 
                  variant="ghost" 
                  className="h-8 w-8 hover:bg-transparent"
                  onClick={clearSearch}
                >
                  <X className="h-4 w-4 text-muted-foreground" />
                </Button>
              )}
              
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-8 w-8 hover:bg-transparent"
                onClick={toggleVoiceSearch}
              >
                <Mic className="h-4 w-4 text-muted-foreground" />
              </Button>
              
              <Button 
                type="submit" 
                size="icon" 
                variant="ghost"
                className="h-8 w-8 hover:bg-transparent"
              >
                <Search className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </form>

          {/* Keyboard shortcut hint */}
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <kbd className="pointer-events-auto inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>
      )}
    </div>
  )
}
