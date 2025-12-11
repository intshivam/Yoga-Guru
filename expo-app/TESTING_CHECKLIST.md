# Testing Checklist

Use this checklist to verify all authentication flows work correctly in the Expo app.

## Pre-Testing Setup

- [ ] Firebase project configured with Authentication and Storage enabled
- [ ] Email/Password authentication provider enabled in Firebase Console
- [ ] Storage rules allow authenticated users to upload files
- [ ] Dependencies installed (`npm install`)
- [ ] App runs without errors (`npm start`)

## Registration Flow

### Happy Path
- [ ] Open app, should show Login screen
- [ ] Tap "Sign up" link
- [ ] Enter first name: "John"
- [ ] Enter last name: "Doe"
- [ ] Enter valid email: "john.doe@example.com"
- [ ] Enter password: "password123" (8+ characters)
- [ ] Enter confirm password: "password123" (matching)
- [ ] Tap "Register"
- [ ] Should navigate to Home screen
- [ ] Should display "John Doe" as display name
- [ ] Should show email address
- [ ] Should show UID

### Validation Errors
- [ ] Try first name with < 3 characters → Should show error "Please enter a valid name!"
- [ ] Try last name with < 3 characters → Should show error "Please enter a valid name!"
- [ ] Try invalid email format → Should show error "Email format is invalid"
- [ ] Try empty email → Should show error "Email cannot be empty"
- [ ] Try password < 8 characters → Should show error "Password must be longer than 8 characters"
- [ ] Try empty password → Should show error "Password cannot be empty"
- [ ] Try mismatched passwords → Should show alert "The passwords do not match"

### Error Cases
- [ ] Try registering with already used email → Should show alert "This email is already registered!"

## Login Flow

### Happy Path
- [ ] From Home screen, tap "Sign Out"
- [ ] Should return to Login screen
- [ ] Enter registered email
- [ ] Enter correct password
- [ ] Tap "Login"
- [ ] Should navigate to Home screen
- [ ] Should display user info correctly

### Validation Errors
- [ ] Try empty email → Should show error "Email cannot be empty"
- [ ] Try invalid email format → Should show error "Email format is invalid"
- [ ] Try empty password → Should show error "Password cannot be empty"
- [ ] Try password < 8 characters → Should show error "Password must be longer than 8 characters"

### Error Cases
- [ ] Try incorrect password → Should show alert "Incorrect Email or Password!"
- [ ] Try unregistered email → Should show alert "Incorrect Email or Password!"

## Session Persistence

- [ ] Log in successfully
- [ ] Close the app completely
- [ ] Reopen the app
- [ ] Should automatically show Home screen (not Login)
- [ ] Should display correct user info
- [ ] Should be able to navigate to Profile without re-authentication

## Profile Editing

### Display Name Update
- [ ] From Home screen, tap "Edit Profile"
- [ ] Should show Profile screen with current info
- [ ] Tap edit button (pencil icon at bottom)
- [ ] Display name field should become editable
- [ ] Change display name to "Jane Smith"
- [ ] Tap "Save" button
- [ ] Should show loading indicator
- [ ] Should return to view mode
- [ ] Should display new name "Jane Smith"
- [ ] Go back to Home
- [ ] Should show updated name on Home screen

### Profile Photo Update
- [ ] From Profile screen, tap edit button
- [ ] Tap edit icon on avatar (small pencil button)
- [ ] Grant photo library permissions if prompted
- [ ] Select an image from gallery
- [ ] Should preview selected image
- [ ] Tap "Save" button
- [ ] Should show loading indicator
- [ ] Should upload to Firebase Storage
- [ ] Should update Firebase Auth profile
- [ ] Should update AsyncStorage
- [ ] Should display new photo immediately
- [ ] Go back to Home and return to Profile
- [ ] Should still show new photo (persisted)

### After App Restart
- [ ] Close app completely
- [ ] Reopen app
- [ ] Navigate to Profile
- [ ] Should show updated display name
- [ ] Should show updated profile photo

## Sign Out

- [ ] From Home screen, tap "Sign Out"
- [ ] Should navigate to Login screen
- [ ] Try to go back → Should not be able to return to Home
- [ ] Close and reopen app
- [ ] Should show Login screen (not Home)
- [ ] User session should be completely cleared

## Edge Cases

- [ ] Try updating profile with empty display name → Should still work (Firebase allows it)
- [ ] Try selecting very large image → Should work (may take longer to upload)
- [ ] Test with slow/intermittent internet → Should show appropriate loading states
- [ ] Test airplane mode during login → Should show error or timeout gracefully
- [ ] Test airplane mode during profile update → Should show error or timeout gracefully

## Firebase Console Verification

- [ ] Check Firebase Authentication → Should see registered users
- [ ] Check user's display name in Firebase → Should match app
- [ ] Check Firebase Storage → Should see uploaded profile photos under user UIDs
- [ ] Verify photoURL in Firebase Auth matches Storage download URL

## Cross-Device Testing (Optional)

If testing on multiple devices:
- [ ] Register on Device A
- [ ] Login on Device B with same credentials
- [ ] Update profile on Device A
- [ ] Logout and login again on Device B
- [ ] Should see updated profile info

## Performance

- [ ] Registration completes within reasonable time (< 5 seconds)
- [ ] Login completes within reasonable time (< 3 seconds)
- [ ] Profile photo upload completes within reasonable time (< 10 seconds for typical photo)
- [ ] No memory leaks or crashes during normal usage
- [ ] App remains responsive during async operations

## Summary

Total Checks: 60+

- [ ] All checks passed
- [ ] Issues found (document below):

---

## Issues Found

(Document any issues or unexpected behavior here)

1. 
2. 
3. 

---

## Test Environment

- Date: _______________
- Tester: _______________
- Device: _______________
- OS Version: _______________
- Expo SDK Version: _______________
- Firebase Project: _______________

---

## Notes

(Add any additional notes or observations)
