# Google Sign-In Setup for Capacitor App

This document explains how to complete the setup for Google Sign-In in both web and mobile environments.

## 🚨 CRITICAL: Missing google-services.json File

**The main reason you're getting "Google Auth plugin is not available" is because the `google-services.json` file is missing.**

### Required Steps to Fix:

## 1. Download google-services.json from Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `cse-portfolio-summary`
3. Go to Project Settings (gear icon)
4. Go to "Your apps" section
5. Find your Android app or add one if it doesn't exist:
   - **Package name:** `com.thebullstock.app`
   - **App nickname:** BullStock (or any name you prefer)
6. Download the `google-services.json` file
7. **IMPORTANT:** Place it in `android/app/google-services.json`

## 2. Get the Correct Android Client ID

You need to replace the placeholder client ID in `src/services/auth-service.js` with your actual Android client ID:

1. In the same Firebase Console, go to Authentication > Sign-in method
2. Enable Google sign-in if not already enabled
3. Copy the **Android Client ID** (NOT the Web Client ID)
4. Replace the placeholder in `auth-service.js`:

```javascript
clientId: 'YOUR_ACTUAL_ANDROID_CLIENT_ID_HERE.apps.googleusercontent.com'
```

### 2. Configure Android App

#### Update `android/app/src/main/res/values/strings.xml`:
```xml
<resources>
    <string name="app_name">BullStock: Stock Portfolio Tracker</string>
    <string name="title_activity_main">BullStock: Stock Portfolio Tracker</string>
    <string name="package_name">com.thebullstock.app</string>
    <string name="custom_url_scheme">com.thebullstock.app</string>
    
    <!-- Add your Google services client ID -->
    <string name="server_client_id">YOUR_ANDROID_CLIENT_ID_HERE</string>
</resources>
```

#### Update `android/app/build.gradle`:
Make sure you have the Google Services plugin:
```gradle
apply plugin: 'com.google.gms.google-services'
```

And add dependencies:
```gradle
dependencies {
    implementation 'com.google.android.gms:play-services-auth:20.7.0'
    // ... other dependencies
}
```

#### Update `android/build.gradle`:
```gradle
buildscript {
    dependencies {
        classpath 'com.google.gms:google-services:4.3.15'
        // ... other dependencies
    }
}
```

### 3. Add google-services.json

Download `google-services.json` from Firebase Console and place it in `android/app/` directory.

## 3. Generate SHA-1 Fingerprint for Android

You need to add your app's SHA-1 fingerprint to Firebase:

### Debug SHA-1 (for development):
```bash
cd android
./gradlew signingReport
```

Or on Windows:
```bash
cd android
gradlew signingReport
```

Look for the SHA1 fingerprint under "Variant: debug" and copy it.

### Add SHA-1 to Firebase:
1. Go back to Firebase Console > Project Settings
2. Scroll to "Your apps" section
3. Click on your Android app
4. Click "Add fingerprint"
5. Paste the SHA-1 fingerprint

## 4. Build and Test

#### For Web Testing:
```bash
npm run dev
```

#### For Android Testing (IMPORTANT - run these in order):
```bash
# 1. Build the web app
npm run build

# 2. Sync with Capacitor (this copies the google-services.json)
npx cap sync android

# 3. Clean and rebuild Android
cd android
./gradlew clean
cd ..

# 4. Run on Android
npx cap run android
```

## How It Works

### Web Environment
- Uses Firebase `signInWithPopup()` with Google provider
- Opens popup window for authentication
- Standard web OAuth flow

### Native Mobile Environment  
- Uses `@capgo/capacitor-social-login` plugin
- Native Google Sign-In SDK
- No popup required, uses native UI
- More secure and better UX

### Platform Detection
The app automatically detects the platform using Capacitor's `isNativePlatform()` and chooses the appropriate authentication method.

## Error Handling

The implementation includes comprehensive error handling for:
- User cancellation
- Network errors
- Authentication failures
- Platform-specific issues

## Files Modified

1. `src/utils/platform.js` - Platform detection utilities
2. `src/services/auth-service.js` - Unified authentication service
3. `src/components/auth/AuthForm.jsx` - Updated to use new service
4. `src/App.jsx` - Initialize Google Auth for native platforms

## Troubleshooting

### Common Issues:

1. **"Invalid client ID"** - Make sure you're using the Android client ID, not web client ID
2. **"App not authorized"** - Ensure your app's package name and SHA-1 fingerprint are registered in Google Cloud Console
3. **"Pop-up blocked"** - Only affects web version, user needs to allow pop-ups

### Testing Checklist:

- [ ] Web version works with popup
- [ ] Android version uses native Google Sign-In
- [ ] Error messages are user-friendly
- [ ] Sign-out works on both platforms
- [ ] Navigation to dashboard works after successful login