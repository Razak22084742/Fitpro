import { SupabaseTest } from "@/components/auth/supabase-test"

export default function TestSupabasePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Supabase Configuration Test</h1>
          <p className="text-muted-foreground">
            Use this page to test your Supabase configuration and OAuth providers
          </p>
        </div>
        <SupabaseTest />
      </div>
    </div>
  )
} 