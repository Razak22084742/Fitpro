"use client"

import { ModernSearchButton } from "@/components/modern-search-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Mic, 
  Keyboard, 
  Sparkles, 
  Zap, 
  Target,
  ArrowRight,
  Star
} from "lucide-react"

export default function SearchDemoPage() {
  return (
    <div className="container py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Modern Search Button Demo</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Experience the next generation of search functionality with voice commands, 
          smart suggestions, and beautiful animations.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Mic className="h-5 w-5 text-blue-500" />
              </div>
              <CardTitle>Voice Search</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Search hands-free with voice commands. Just click the microphone icon and speak your query.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <Keyboard className="h-5 w-5 text-green-500" />
              </div>
              <CardTitle>Keyboard Shortcuts</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">⌘</kbd> + <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">K</kbd> to quickly open the search modal.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Target className="h-5 w-5 text-purple-500" />
              </div>
              <CardTitle>Smart Categories</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Filter your search by categories like workouts, nutrition, progress tracking, and more.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Zap className="h-5 w-5 text-yellow-500" />
              </div>
              <CardTitle>Trending Searches</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Discover popular and trending search terms with real-time indicators.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-pink-500/10 rounded-lg">
                <Sparkles className="h-5 w-5 text-pink-500" />
              </div>
              <CardTitle>AI-Powered</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Get intelligent search suggestions and personalized results based on your preferences.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <Star className="h-5 w-5 text-red-500" />
              </div>
              <CardTitle>Recent Searches</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Your search history is automatically saved and easily accessible for quick access.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Search Variants Demo */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-center">Search Button Variants</h2>
        
        {/* Default Variant */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Default Search Bar
            </CardTitle>
            <CardDescription>
              The standard search bar with voice search, clear button, and keyboard shortcuts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <ModernSearchButton 
                placeholder="Try searching for workouts, nutrition, or features..."
                className="w-full max-w-md"
              />
            </div>
          </CardContent>
        </Card>

        {/* Compact Variant */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Compact Search Button
            </CardTitle>
            <CardDescription>
              A minimal search button that expands into a full search modal when clicked.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center gap-4">
              <ModernSearchButton 
                variant="compact"
                size="sm"
                className="w-8 h-8"
              />
              <ModernSearchButton 
                variant="compact"
                size="md"
                className="w-10 h-10"
              />
              <ModernSearchButton 
                variant="compact"
                size="lg"
                className="w-12 h-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Different Sizes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Different Sizes
            </CardTitle>
            <CardDescription>
              Choose from small, medium, and large search bars to fit your design needs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 items-center">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium w-16">Small:</span>
                <ModernSearchButton 
                  size="sm"
                  placeholder="Small search..."
                  className="w-64"
                />
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium w-16">Medium:</span>
                <ModernSearchButton 
                  size="md"
                  placeholder="Medium search..."
                  className="w-64"
                />
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium w-16">Large:</span>
                <ModernSearchButton 
                  size="lg"
                  placeholder="Large search..."
                  className="w-64"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Instructions */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowRight className="h-5 w-5" />
            How to Use
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">Keyboard Shortcuts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">⌘</kbd> + <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">K</kbd> - Open search modal</li>
                <li>• <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Esc</kbd> - Close search modal</li>
                <li>• <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Enter</kbd> - Execute search</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Voice Commands</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Click the microphone icon to start voice search</li>
                <li>• Speak your search query clearly</li>
                <li>• Click again to stop recording</li>
                <li>• The search will execute automatically</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold">Smart Features</h4>
            <div className="grid md:grid-cols-3 gap-2 text-sm text-muted-foreground">
              <div>• Recent searches are saved automatically</div>
              <div>• Trending searches with real-time indicators</div>
              <div>• Category filtering for precise results</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Integration Examples */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Integration Examples</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Header Integration</CardTitle>
              <CardDescription>
                Perfect for navigation headers and top bars
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="text-lg font-semibold">FitLife Pro</div>
                <ModernSearchButton 
                  variant="compact"
                  size="sm"
                  className="w-8 h-8"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sidebar Integration</CardTitle>
              <CardDescription>
                Great for sidebar navigation and filters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <ModernSearchButton 
                  placeholder="Search in sidebar..."
                  size="sm"
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground">
                  Use this in sidebar navigation for quick access to content
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Call to Action */}
      <Card className="text-center bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <CardContent className="pt-6">
          <h3 className="text-xl font-bold mb-2">Ready to Implement?</h3>
          <p className="text-primary-foreground/80 mb-4">
            The modern search button is now ready to use throughout your fitness app!
          </p>
          <div className="flex justify-center gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white">
              Voice Search
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white">
              Keyboard Shortcuts
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white">
              Smart Suggestions
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
