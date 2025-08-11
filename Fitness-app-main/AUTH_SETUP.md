# Authentication Setup Guide

## Supabase Configuration

### 1. Create a Supabase Project
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Wait for the project to be ready

### 2. Get Your Credentials
1. Go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://your-project-id.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)

### 3. Update Environment Variables
Edit your `.env.local` file and replace the placeholder values:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## OAuth Provider Setup (Optional)

### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client IDs**
5. Set up OAuth consent screen
6. Add authorized redirect URIs:
   - `https://your-project-id.supabase.co/auth/v1/callback`
7. Copy the Client ID and Client Secret
8. In Supabase Dashboard, go to **Authentication** → **Providers** → **Google**
9. Enable Google provider and add your Client ID and Client Secret

### GitHub OAuth Setup
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in the application details:
   - **Application name**: FitLife Pro
   - **Homepage URL**: `http://localhost:3000` (for development)
   - **Authorization callback URL**: `https://your-project-id.supabase.co/auth/v1/callback`
4. Copy the Client ID and Client Secret
5. In Supabase Dashboard, go to **Authentication** → **Providers** → **GitHub**
6. Enable GitHub provider and add your Client ID and Client Secret

## Database Schema Setup

### Create Profiles Table
Run this SQL in your Supabase SQL editor:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  email TEXT,
  marketing_consent BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, first_name, last_name, marketing_consent)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name',
    COALESCE((NEW.raw_user_meta_data->>'marketing_consent')::boolean, false)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

## Testing Authentication

### Email/Password Authentication
1. Start the development server: `npm run dev`
2. Go to `http://localhost:3000/signup`
3. Create a new account with email and password
4. Check your email for confirmation link
5. Sign in at `http://localhost:3000/login`

### OAuth Authentication
1. Make sure OAuth providers are configured in Supabase
2. Go to login or signup page
3. Click on Google or GitHub button
4. Complete the OAuth flow
5. You should be redirected to the dashboard

## Troubleshooting

### Common Issues

1. **"Invalid URL" Error**
   - Make sure your Supabase URL is correct in `.env.local`
   - URL should start with `https://` and end with `.supabase.co`

2. **OAuth Not Working**
   - Check that OAuth providers are enabled in Supabase
   - Verify redirect URIs are correct
   - Make sure Client ID and Client Secret are properly configured

3. **Database Errors**
   - Run the SQL commands above to create the profiles table
   - Check that Row Level Security policies are in place

4. **Environment Variables Not Loading**
   - Restart the development server after updating `.env.local`
   - Make sure the file is in the root directory of your project

### Getting Help
- Check Supabase documentation: https://supabase.com/docs
- Join Supabase Discord: https://discord.supabase.com
- Check Next.js documentation: https://nextjs.org/docs 