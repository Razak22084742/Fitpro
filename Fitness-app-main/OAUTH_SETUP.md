# OAuth Setup Guide - Google & GitHub Authentication

## Why OAuth Isn't Working

The Google and GitHub login buttons aren't working because the OAuth providers need to be configured in your Supabase project. This guide will walk you through the complete setup process.

## Prerequisites

1. **Supabase Project**: You need a Supabase project with real credentials (not placeholder values)
2. **Google Cloud Console Account**: For Google OAuth
3. **GitHub Account**: For GitHub OAuth

## Step 1: Update Your Environment Variables

First, make sure you have real Supabase credentials in your `.env.local` file:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-actual-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-actual-key-here
```

**Important**: Replace the placeholder values with your actual Supabase project URL and anon key.

## Step 2: Google OAuth Setup

### 2.1 Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API**:
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API" and enable it
4. Create OAuth 2.0 credentials:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add these **Authorized redirect URIs**:
     ```
     https://your-project-id.supabase.co/auth/v1/callback
     http://localhost:3000/auth/callback
     ```
   - Copy the **Client ID** and **Client Secret**

### 2.2 Configure Google in Supabase

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **Authentication** → **Providers**
4. Find **Google** and click "Edit"
5. Enable Google provider
6. Enter your Google Client ID and Client Secret
7. Save the configuration

## Step 3: GitHub OAuth Setup

### 3.1 Create GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **"New OAuth App"**
3. Fill in the application details:
   - **Application name**: FitLife Pro
   - **Homepage URL**: `http://localhost:3000`
   - **Application description**: Fitness tracking and workout platform
   - **Authorization callback URL**: `https://your-project-id.supabase.co/auth/v1/callback`
4. Click **"Register application"**
5. Copy the **Client ID** and **Client Secret**

### 3.2 Configure GitHub in Supabase

1. In your Supabase Dashboard, go to **Authentication** → **Providers**
2. Find **GitHub** and click "Edit"
3. Enable GitHub provider
4. Enter your GitHub Client ID and Client Secret
5. Save the configuration

## Step 4: Test OAuth Authentication

### 4.1 Restart Your Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart it
npm run dev
```

### 4.2 Test the OAuth Buttons

1. Go to `http://localhost:3000/login`
2. Click the **Google** or **GitHub** button
3. You should be redirected to the respective OAuth provider
4. After authentication, you'll be redirected back to your app

## Troubleshooting Common Issues

### Issue 1: "Invalid redirect URI" Error

**Solution**: Make sure the redirect URI in your OAuth app matches exactly:
- For Google: `https://your-project-id.supabase.co/auth/v1/callback`
- For GitHub: `https://your-project-id.supabase.co/auth/v1/callback`

### Issue 2: "Client ID not found" Error

**Solution**: 
1. Double-check your Client ID and Client Secret in Supabase
2. Make sure you copied the entire Client ID (it's usually a long string)
3. Verify the OAuth provider is enabled in Supabase

### Issue 3: "Redirect URI mismatch" Error

**Solution**: 
1. Check that your Supabase project URL is correct
2. Make sure you're using the right project ID in the redirect URI
3. Verify the redirect URI format is exactly as shown above

### Issue 4: OAuth buttons don't respond

**Solution**:
1. Check the browser console for JavaScript errors
2. Make sure your Supabase credentials are correct
3. Verify the auth callback route is working

## Debugging Steps

### 1. Check Browser Console

Open your browser's developer tools (F12) and check the Console tab for any error messages when clicking the OAuth buttons.

### 2. Verify Supabase Configuration

Add this temporary debug code to your login form to check if Supabase is properly configured:

```typescript
// Add this to your login form component temporarily
useEffect(() => {
  console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
  console.log('Supabase Key exists:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
}, [])
```

### 3. Test Supabase Connection

You can test if your Supabase connection is working by trying to sign up with email/password first.

## Alternative: Quick Test Setup

If you want to test OAuth quickly without setting up your own providers, you can:

1. Use a test Supabase project with pre-configured OAuth
2. Or temporarily disable OAuth and use only email/password authentication

## Next Steps

Once OAuth is working:

1. **Customize the OAuth flow**: Add custom redirect URLs
2. **Handle user data**: Set up profile creation for OAuth users
3. **Add more providers**: Consider adding Facebook, Twitter, etc.
4. **Production setup**: Update redirect URIs for your production domain

## Need Help?

If you're still having issues:

1. Check the [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
2. Join the [Supabase Discord](https://discord.supabase.com) for community support
3. Check the [GitHub Issues](https://github.com/supabase/supabase/issues) for known problems

## Quick Checklist

- [ ] Supabase project created with real credentials
- [ ] Environment variables updated with real values
- [ ] Google OAuth app created with correct redirect URI
- [ ] GitHub OAuth app created with correct redirect URI
- [ ] OAuth providers enabled in Supabase dashboard
- [ ] Client IDs and secrets added to Supabase
- [ ] Development server restarted
- [ ] OAuth buttons tested

Once you complete this checklist, your Google and GitHub authentication should work perfectly! 🎉 