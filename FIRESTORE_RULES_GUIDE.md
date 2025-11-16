# Firestore Security Rules - Deployment & Testing Guide

## 📋 Overview

Your Firestore security rules have been enhanced with comprehensive validation and security checks. This guide shows you how to deploy and test them.

---

## 🚀 Deployment

### Deploy Rules to Production

```bash
# Deploy only Firestore rules
firebase deploy --only firestore:rules

# Or deploy everything (hosting + rules)
firebase deploy
```

### Verify Deployment

After deployment, check the Firebase Console:
1. Go to **Firebase Console** → Your Project
2. Navigate to **Firestore Database** → **Rules** tab
3. Verify the rules match your `firestore.rules` file
4. Check the "Last deployed" timestamp

---

## 🔍 What's New in Your Rules

### Enhanced Security Features

| Feature | Before | After |
|---------|--------|-------|
| **User Authentication** | ✅ Required | ✅ Required |
| **Data Validation** | ❌ None | ✅ Comprehensive |
| **Type Checking** | ❌ None | ✅ All fields |
| **Length Limits** | ❌ None | ✅ Max 100 chars (names) |
| **XSS Protection** | ❌ None | ✅ String sanitization |
| **Email Protection** | ❌ Can be changed | ✅ Read-only after creation |
| **Numeric Ranges** | ❌ None | ✅ Min/Max validation |
| **Default Deny** | ⚠️ Implicit | ✅ Explicit deny-all |

### Validation Rules

#### User Profile (`/artifacts/{appId}/users/{userId}`)
- **firstName**: String, 0-100 chars, XSS-safe
- **lastName**: String, 0-100 chars, XSS-safe
- **email**: String, must match Firebase Auth email (cannot be changed)
- **updatedAt**: Timestamp
- **Delete**: Blocked (users cannot delete their profile)

#### Transactions (`/artifacts/{appId}/users/{userId}/transactions/{txId}`)
- **date**: String, YYYY-MM-DD format
- **ticker**: String, 1-20 chars
- **type**: Must be 'Buy' or 'Sell'
- **quantity**: Number, 1 to 1000000000
- **price**: Number, 0.01 to 1000000
- **costs**: Number, 0 to 10000000000
- **commissionPercent**: Number, 0 to 100%

#### Dividends (`/artifacts/{appId}/users/{userId}/dividends/{divId}`)
- **date**: String, YYYY-MM-DD format
- **ticker**: String, 1-20 chars
- **amount**: Number, 0.01 to 1000000000

---

## 🧪 Testing Rules

### Option 1: Firebase Console Rules Playground

1. **Navigate to Rules Playground**:
   - Firebase Console → Firestore Database → Rules
   - Click "Rules Playground" tab

2. **Test Scenarios**:

   **✅ Valid Transaction Write (Should Succeed):**
   ```
   Location: /artifacts/default-cse-ledger/users/test-user-id/transactions/tx123
   Type: create
   Authenticated: Yes (UID: test-user-id)
   
   Data:
   {
     "date": "2025-11-04",
     "ticker": "SAMP",
     "type": "Buy",
     "quantity": 100,
     "price": 45.50,
     "costs": 51.92,
     "commissionPercent": 1.12
   }
   ```

   **❌ Invalid Transaction (Should Fail - Missing Field):**
   ```
   Location: /artifacts/default-cse-ledger/users/test-user-id/transactions/tx123
   Type: create
   Authenticated: Yes (UID: test-user-id)
   
   Data:
   {
     "date": "2025-11-04",
     "ticker": "SAMP"
     // Missing required fields - should fail
   }
   ```

   **❌ Unauthorized Access (Should Fail):**
   ```
   Location: /artifacts/default-cse-ledger/users/other-user-id/transactions/tx123
   Type: read
   Authenticated: Yes (UID: test-user-id)
   // Trying to access another user's data - should fail
   ```

### Option 2: Firebase Emulator (Local Testing)

1. **Install Firebase Tools** (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Emulator**:
   ```bash
   firebase init emulators
   # Select Firestore emulator
   ```

3. **Start Emulator**:
   ```bash
   firebase emulators:start --only firestore
   ```

4. **Access Emulator UI**:
   - Open: http://localhost:4000
   - Navigate to Firestore tab
   - Manually test CRUD operations

5. **Update Your App to Use Emulator** (for testing):
   
   In `src/services/firebase-config.js`, add:
   ```javascript
   import { connectFirestoreEmulator } from 'firebase/firestore';
   
   // After initializing db
   if (import.meta.env.DEV) {
     connectFirestoreEmulator(db, 'localhost', 8080);
   }
   ```

### Option 3: Automated Testing with Jest

Create `firestore.rules.test.js`:

```javascript
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';

describe('Firestore Security Rules', () => {
  let testEnv;
  
  beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: 'test-project',
      firestore: {
        rules: fs.readFileSync('firestore.rules', 'utf8')
      }
    });
  });
  
  test('User can read their own transactions', async () => {
    const alice = testEnv.authenticatedContext('alice');
    await assertSucceeds(
      alice.firestore()
        .doc('artifacts/default/users/alice/transactions/tx1')
        .get()
    );
  });
  
  test('User cannot read other user transactions', async () => {
    const alice = testEnv.authenticatedContext('alice');
    await assertFails(
      alice.firestore()
        .doc('artifacts/default/users/bob/transactions/tx1')
        .get()
    );
  });
});
```

---

## 📊 Testing Checklist

Use this checklist to verify your rules:

### User Profile Tests
- [ ] ✅ Authenticated user can read their own profile
- [ ] ❌ Unauthenticated user cannot read any profile
- [ ] ❌ User cannot read another user's profile
- [ ] ✅ User can create their profile with valid data
- [ ] ❌ User cannot create profile with missing fields
- [ ] ❌ User cannot create profile with invalid firstName (>100 chars)
- [ ] ❌ User cannot create profile with XSS in firstName (`<script>`)
- [ ] ✅ User can update firstName and lastName
- [ ] ❌ User cannot change their email
- [ ] ❌ User cannot delete their profile

### Transaction Tests
- [ ] ✅ User can create valid transaction
- [ ] ❌ User cannot create transaction without required fields
- [ ] ❌ User cannot create transaction with invalid type (not Buy/Sell)
- [ ] ❌ User cannot create transaction with negative quantity
- [ ] ❌ User cannot create transaction with quantity > 100M
- [ ] ❌ User cannot create transaction with price < 0.01
- [ ] ❌ User cannot create transaction with invalid date format
- [ ] ✅ User can update their own transaction
- [ ] ✅ User can delete their own transaction
- [ ] ❌ User cannot access another user's transactions

### Default Deny Tests
- [ ] ❌ Cannot access unknown paths
- [ ] ❌ Cannot create documents outside user scope

---

## 🔄 Rollback Instructions

If rules cause issues in production:

```bash
# Deploy previous rules from git history
git checkout HEAD~1 firestore.rules
firebase deploy --only firestore:rules

# Or use Firebase Console to manually revert
# Console → Firestore → Rules → View History → Restore Previous Version
```

---

## 🛠️ Common Issues & Solutions

### Issue: "Permission Denied" errors after deployment

**Cause**: Rules are more restrictive than before  
**Solution**: 
1. Check if your client code sends all required fields
2. Verify field types match the rules (string, number, timestamp)
3. Check date format is exactly YYYY-MM-DD
4. Ensure email matches Firebase Auth email

### Issue: Rules deployment fails

**Cause**: Syntax error in firestore.rules  
**Solution**:
```bash
# Validate rules locally before deploying
firebase deploy --only firestore:rules --dry-run
```

### Issue: Can't update firstName/lastName

**Cause**: Missing required fields in update request  
**Solution**: Include all fields (firstName, lastName, email, updatedAt) in update, even if only changing one field.

---

## 📝 Best Practices

1. **Test Before Deploying**: Always test rules in emulator or playground first
2. **Deploy During Low Traffic**: Deploy rules during off-peak hours
3. **Monitor After Deployment**: Check Firebase Console for permission denied errors
4. **Keep Rules in Git**: Your `firestore.rules` is now version controlled
5. **Document Changes**: Add comments to rules when making significant changes
6. **Use Helper Functions**: Rules include reusable functions (isAuthenticated, isOwner, etc.)

---

## 🚨 Emergency Contacts

If rules break production:

1. **Quick Rollback**: Use Firebase Console → Rules → History → Restore
2. **Temporary Fix**: Make rules permissive temporarily:
   ```javascript
   match /{document=**} {
     allow read, write: if request.auth != null;
   }
   ```
3. **Deploy Fix**: Fix issues locally → Test → Deploy properly

---

## ✅ Deployment Command Summary

```bash
# Test locally
firebase emulators:start --only firestore

# Validate rules
firebase deploy --only firestore:rules --dry-run

# Deploy to production
firebase deploy --only firestore:rules

# Deploy everything
firebase deploy

# Check deployment status
firebase deploy:list
```

---

**Last Updated**: November 4, 2025  
**Status**: ✅ Ready to Deploy
