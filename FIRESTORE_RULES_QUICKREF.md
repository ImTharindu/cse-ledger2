# 🔐 Firestore Security Rules - Quick Reference

## Current vs Enhanced Rules

### ⚠️ Your Current Rules (Firebase Console)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /artifacts/{appId}/users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Issues:**
- ❌ No data validation
- ❌ No type checking
- ❌ No field restrictions
- ❌ No XSS protection
- ❌ Users can change their email
- ❌ No default deny-all

---

### ✅ Enhanced Rules (firestore.rules)

**New Features:**
- ✅ Comprehensive field validation
- ✅ Type checking (string, number, timestamp)
- ✅ Length limits (names max 100 chars)
- ✅ XSS protection (blocks script tags, JS protocols)
- ✅ Email protection (read-only)
- ✅ Numeric range validation
- ✅ Date format validation (YYYY-MM-DD)
- ✅ Explicit default deny-all
- ✅ Helper functions for reusability

---

## 🚀 Deploy Commands

```bash
# Test rules syntax
firebase deploy --only firestore:rules --dry-run

# Deploy rules only
firebase deploy --only firestore:rules

# Deploy everything (hosting + rules)
firebase deploy
```

---

## 📊 Validation Summary

### User Profile
| Field | Type | Validation |
|-------|------|------------|
| firstName | string | 0-100 chars, XSS-safe |
| lastName | string | 0-100 chars, XSS-safe |
| email | string | Must match Auth email, read-only |
| updatedAt | timestamp | Required |

### Transactions
| Field | Type | Validation |
|-------|------|------------|
| date | string | YYYY-MM-DD format |
| ticker | string | 1-20 chars |
| type | string | 'Buy' or 'Sell' only |
| quantity | number | 1 to 100M |
| price | number | 0.01 to 1M LKR |
| costs | number | 0 to 10M LKR |
| commissionPercent | number | 0 to 100% |

### Dividends
| Field | Type | Validation |
|-------|------|------------|
| date | string | YYYY-MM-DD format |
| ticker | string | 1-20 chars |
| amount | number | 0.01 to 100M LKR |

---

## 🧪 Quick Test (Firebase Console Playground)

### Test 1: Valid Transaction (Should ✅ Pass)
```
Path: /artifacts/default-cse-ledger/users/YOUR_UID/transactions/test
Method: create
Auth: Authenticated (YOUR_UID)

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

### Test 2: Invalid Transaction (Should ❌ Fail)
```
Path: /artifacts/default-cse-ledger/users/YOUR_UID/transactions/test
Method: create
Auth: Authenticated (YOUR_UID)

Data:
{
  "date": "2025-11-04",
  "ticker": "SAMP",
  "type": "Invalid"  ← Not 'Buy' or 'Sell'
}
```

### Test 3: Unauthorized Access (Should ❌ Fail)
```
Path: /artifacts/default-cse-ledger/users/OTHER_UID/transactions/test
Method: read
Auth: Authenticated (YOUR_UID)  ← Different UID
```

---

## ⚠️ Breaking Changes

If you deploy the enhanced rules, these operations will NOW FAIL:

1. **❌ Creating profile without all fields**
   ```javascript
   // WILL FAIL - missing updatedAt
   setDoc(userDocRef, {
     firstName: "John",
     lastName: "Doe",
     email: "john@example.com"
     // updatedAt: missing!
   });
   ```
   
   **Fix:** Add all required fields
   ```javascript
   setDoc(userDocRef, {
     firstName: "John",
     lastName: "Doe",
     email: currentUser.email,
     updatedAt: new Date().toISOString()
   });
   ```

2. **❌ Creating transaction with invalid type**
   ```javascript
   // WILL FAIL - invalid type
   addDoc(transactionsRef, {
     type: "Purchase"  // Must be "Buy" or "Sell"
   });
   ```

3. **❌ Names longer than 100 characters**
   ```javascript
   // WILL FAIL - too long
   setDoc(userDocRef, {
     firstName: "A".repeat(101)  // Max 100 chars
   });
   ```

4. **❌ XSS attempts**
   ```javascript
   // WILL FAIL - XSS protection
   setDoc(userDocRef, {
     firstName: "<script>alert('xss')</script>"
   });
   ```

---

## 🔄 Rollback Plan

If issues occur after deployment:

1. **Option 1: Firebase Console**
   - Go to Firestore → Rules → History
   - Click "Restore" on previous version

2. **Option 2: Git Rollback**
   ```bash
   git checkout HEAD~1 firestore.rules
   firebase deploy --only firestore:rules
   ```

3. **Option 3: Quick Permissive Rules** (Emergency)
   ```javascript
   match /{document=**} {
     allow read, write: if request.auth != null;
   }
   ```

---

## ✅ Pre-Deployment Checklist

- [ ] Review enhanced rules in `firestore.rules`
- [ ] Test in Firebase Console Rules Playground
- [ ] Verify client code sends all required fields
- [ ] Check date formats are YYYY-MM-DD
- [ ] Ensure email matches Firebase Auth email
- [ ] Test locally with Firebase Emulator (optional)
- [ ] Deploy during low-traffic period
- [ ] Monitor Firebase Console for errors after deploy

---

## 📞 Need Help?

- **Documentation**: `FIRESTORE_RULES_GUIDE.md` (comprehensive guide)
- **Rules File**: `firestore.rules` (actual rules)
- **Firebase Console**: https://console.firebase.google.com
- **Rules Reference**: https://firebase.google.com/docs/firestore/security/rules-structure

---

**Ready to deploy?** Run: `firebase deploy --only firestore:rules`
