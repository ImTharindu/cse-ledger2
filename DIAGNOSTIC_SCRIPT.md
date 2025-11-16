# Google Sign-In Diagnostic Script

## Copy and paste this in your mobile app's browser console (if you can access it)

```javascript
// Diagnostic Script for Google Sign-In Issues
console.log('=== GOOGLE SIGN-IN DIAGNOSTICS ===');

// Check platform
console.log('Platform detection:');
console.log('- isNative:', window.Capacitor?.isNativePlatform());
console.log('- platform:', window.Capacitor?.getPlatform());

// Check if SocialLogin is available
console.log('Plugin availability:');
console.log('- SocialLogin available:', !!window.SocialLogin);
console.log('- Capacitor available:', !!window.Capacitor);

// Check Firebase config
console.log('Firebase config:');
console.log('- Auth initialized:', !!window.firebase);

// Test SocialLogin directly (only run this if above checks pass)
async function testSocialLogin() {
    try {
        console.log('Testing SocialLogin directly...');
        
        // Import the plugin
        const { SocialLogin } = await import('@capgo/capacitor-social-login');
        
        // Try to initialize
        await SocialLogin.initialize({
            google: {
                webClientId: 'YOUR_CLIENT_ID_HERE'
            }
        });
        
        console.log('SocialLogin initialized successfully');
        
        // Try login
        const result = await SocialLogin.login({
            provider: 'google'
        });
        
        console.log('LOGIN SUCCESS:', result);
        
    } catch (error) {
        console.error('DIRECT TEST FAILED:', error);
        console.error('Error details:', {
            name: error.name,
            message: error.message,
            stack: error.stack
        });
    }
}

// Uncomment to run the test:
// testSocialLogin();
```

## Quick Fixes to Try:

### 1. Enable Web Fallback (Immediate Fix)
In your mobile app's browser console, run:
```javascript
localStorage.setItem('useWebFallback', 'true');
// Then try Google Sign-In again
```

### 2. Clear App Data
- Go to Android Settings → Apps → Your App → Storage → Clear Data
- This clears any cached authentication state

### 3. Check Logcat Output
The simple test function will output detailed logs. Check Android Studio's Logcat for:
- "SIMPLE GOOGLE SIGN-IN TEST"
- "LOGIN SUCCESSFUL" or error messages
- Any native plugin errors

### 4. Verify Plugin Installation
Run in terminal:
```bash
npx cap ls
# Should show @capgo/capacitor-social-login in the list
```

## Expected Behavior:

1. **Simple test should work** - If it doesn't, it's a plugin configuration issue
2. **Detailed logs should show** exactly where the cancellation happens
3. **Web fallback should work** as a temporary solution

After running the simple test, check the logs to see exactly what's happening!