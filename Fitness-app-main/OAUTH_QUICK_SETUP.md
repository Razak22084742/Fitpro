# Quick OAuth Setup Guide

## Current Status
✅ **Fixed**: Removed duplicate OAuth buttons from login page  
✅ **Fixed**: Added proper redirect handling in login functions  
❌ **Pending**: OAuth providers need to be configured in Supabase

## What's Fixed
1. **Duplicate Buttons**: Removed the duplicate Google/GitHub buttons that had no click handlers
2. **Redirect Handling**: Added proper URL redirection when OAuth is successful
3. **Debug Logging**: Added console logs to help troubleshoot OAuth issues

## What You Need to Do

### Step 1: Configure Google OAuth in Supabase

1. **Go to Google Cloud Console**:
   - Visit: https://console.cloud.google.com/
   - Create a new project or select existing one
   - Enable "Google+ API" in APIs & Services → Library

2. **Create OAuth Credentials**:
   - Go to APIs & Services → Credentials
   - Click "Create Credentials" → "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add these redirect URIs:
     ```
     https://thwoelgiyurvfomkowwa.supabase.co/auth/v1/callback
     http://localhost:3001/auth/callback
     ```
   - Copy the Client ID and Client Secret

3. **Configure in Supabase**:
   - Go to: https://supabase.com/dashboard/project/thwoelgiyurvfomkowwa
   - Navigate to Authentication → Providers
   - Find Google and click "Edit"
   - Enable Google provider
   - Enter your Google Client ID and Client Secret
   - Save

### Step 2: Configure GitHub OAuth in Supabase

1. **Create GitHub OAuth App**:
   - Go to: https://github.com/settings/developers
   - Click "New OAuth App"
   - Fill in:
     - Application name: FitLife Pro
     - Homepage URL: `http://localhost:3001`
     - Authorization callback URL: `https://thwoelgiyurvfomkowwa.supabase.co/auth/v1/callback`
   - Copy Client ID and Client Secret

2. **Configure in Supabase**:
   - In Supabase Dashboard → Authentication → Providers
   - Find GitHub and click "Edit"
   - Enable GitHub provider
   - Enter GitHub Client ID and Client Secret
   - Save

### Step 3: Test the OAuth

1. **Restart your development server**:
   ```bash
   # Stop current server (Ctrl+C)
   npm run dev
   ```

2. **Test the buttons**:
   - Go to http://localhost:3001/login
   - Click Google or GitHub button
   - Check browser console for debug logs
   - You should be redirected to the OAuth provider

## Troubleshooting

### If buttons don't work:
1. Check browser console (F12) for error messages
2. Verify Supabase URL is correct in `.env.local`
3. Make sure OAuth providers are enabled in Supabase dashboard

### Common Errors:
- **"Invalid redirect URI"**: Check that redirect URIs match exactly
- **"Client ID not found"**: Verify Client ID/Secret in Supabase
- **"Provider not enabled"**: Enable the provider in Supabase dashboard

## Current Environment
- **Supabase URL**: https://thwoelgiyurvfomkowwa.supabase.co
- **App URL**: http://localhost:3001
- **Callback URL**: http://localhost:3001/auth/callback

## Next Steps
Once OAuth is configured:
1. Test both Google and GitHub login
2. Verify users are redirected to dashboard after login
3. Check that user profiles are created properly
4. Remove debug console.log statements if everything works

## Need Help?
- Check Supabase Auth docs: https://supabase.com/docs/guides/auth
- Join Supabase Discord: https://discord.supabase.com
- Review the full OAUTH_SETUP.md for detailed instructions 