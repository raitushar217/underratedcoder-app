# Google Sign-In with Supabase Setup Instructions

## 1. Supabase Setup

### Create a Supabase Project
1. Go to https://supabase.com
2. Create a new project
3. Wait for the project to be provisioned

### Get Supabase Credentials
1. Go to Project Settings > API
2. Copy your **Project URL** (SUPABASE_URL)
3. Copy your **anon/public key** (SUPABASE_ANON_KEY)
4. Update these values in `src/config/supabase.js`

### Enable Google OAuth in Supabase
1. Go to Authentication > Providers
2. Find "Google" and enable it
3. You'll see fields for "Client ID" and "Client Secret"
4. Keep this page open - we'll add these after creating Google OAuth credentials

## 2. Google Cloud Console Setup

### Create OAuth Credentials
1. Go to https://console.cloud.google.com
2. Create a new project or select an existing one
3. Enable Google+ API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it

### Create OAuth Client ID
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. If prompted, configure the OAuth consent screen first:
   - User Type: External
   - Add app name, email, and logo
   - Add authorized domains (optional for testing)

### Create Web Application Credentials (for Supabase)
1. Application type: **Web application**
2. Name: "Supabase Auth"
3. Authorized redirect URIs: Add your Supabase callback URL
   - Format: `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`
   - Get this from Supabase Auth > Providers > Google page
4. Click Create
5. Copy the **Client ID** and **Client Secret**
6. Add these to Supabase (Authentication > Providers > Google)

### Create Android Credentials (for React Native)
1. Click "Create Credentials" > "OAuth client ID" again
2. Application type: **Android**
3. Name: "UnderratedCoder Android"
4. Package name: `com.underratedcoderapp` (must match your app)
5. Get SHA-1 certificate fingerprint:
   - For debug: Run this command in your project directory:
     ```
     cd android
     ./gradlew signingReport
     ```
     (On Windows: `gradlew.bat signingReport`)
   - Copy the SHA-1 from "Variant: debug" section
6. Paste the SHA-1 and click Create
7. Copy the **Client ID** (this is your Android Client ID, you don't need the secret)

### Create Web Client ID (for React Native Google Sign-In)
1. Create another Web application OAuth client
2. Name: "React Native Web Client"
3. No redirect URIs needed for this one
4. Copy this **Client ID** - this is your `webClientId` for React Native

## 3. Update Your Code

### Update Supabase Config
In `src/config/supabase.js`:
```javascript
const SUPABASE_URL = 'https://xxxxx.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

### Update Auth Context
In `src/context/AuthContext.jsx`:
```javascript
GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
});
```
Use the Web Client ID you created in step "Create Web Client ID" above.

## 4. Android Configuration

### Update android/app/build.gradle
The package name must match what you used in Google Cloud Console:
```gradle
defaultConfig {
    applicationId "com.underratedcoderapp"
    // ... rest of config
}
```

### No Additional Google Services Config Needed
The @react-native-google-signin/google-signin package handles everything automatically. You don't need to download google-services.json for basic OAuth.

## 5. Rebuild and Test

```bash
# Rebuild the Android app
npm run android
```

## 6. Testing the Flow

1. Open the app
2. Navigate to the Login screen
3. Click "Continue with Google"
4. Select your Google account
5. You should be redirected back to the app and signed in!

## 7. Check User Data

You can check signed-in users in:
- Supabase Dashboard > Authentication > Users

## Troubleshooting

### Error: "DEVELOPER_ERROR"
- SHA-1 certificate doesn't match
- Package name doesn't match
- Wait a few minutes after creating credentials (they take time to propagate)

### Error: "Network request failed"
- Check your Supabase URL and keys
- Make sure Google provider is enabled in Supabase

### Error: "Invalid client"
- Web Client ID is incorrect
- Make sure you're using the Web application client ID in the code

### Error: "Redirect URI mismatch"
- Supabase callback URL not added to Google Cloud Console
- Format should be: `https://YOUR_PROJECT.supabase.co/auth/v1/callback`

## Notes

- **Debug Mode**: The SHA-1 fingerprint changes between debug and release builds
- **Production**: You'll need to create OAuth credentials for your release keystore
- **iOS**: If you plan to support iOS, you'll need additional setup with iOS Client ID
