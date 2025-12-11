# Firebase Auth Implementation for Yoga Guru Expo App

This document describes the implementation of Firebase authentication flows for the Expo/React Native version of the Yoga Guru app.

## Overview

The implementation recreates the Flutter app's authentication system using:
- Firebase JS SDK for authentication and storage
- AsyncStorage for session persistence
- React Navigation for screen management
- React Context for state management
- Expo Image Picker for profile photo selection

## Architecture

### Services Layer

#### `src/services/firebase.ts`
- Initializes Firebase app with configuration from environment variables
- Exports `auth` and `storage` instances
- Configuration uses hardcoded fallback values from `google-services.json`

#### `src/services/auth.ts`
Recreates the Flutter `Auth` class with methods:

- **`signIn(email, password)`**: Authenticates user and saves to AsyncStorage
- **`signUp(email, password, fname, lname)`**: Creates account, sets display name, saves to AsyncStorage
- **`updateCurrentUser(displayName?, photoUrl?)`**: Updates Firebase profile and AsyncStorage
- **`storeProfilePhoto(uri)`**: Uploads image to Firebase Storage under user's UID
- **`signOut()`**: Clears AsyncStorage and signs out from Firebase
- **`getCurrentUser()`**: Returns current user's UID
- **`getUserFromStorage()`**: Retrieves user data from AsyncStorage

### Context Layer

#### `src/contexts/UserContext.tsx`
- Provides global user state across the app
- Hydrates user data from AsyncStorage on app launch (matches Flutter's `main.dart` behavior)
- Exposes `user`, `setUser`, and `loading` to components

### Navigation Layer

#### `src/navigation/AppNavigator.tsx`
- Uses React Navigation Native Stack
- Shows Auth stack (Login/Register) when user is null
- Shows App stack (Home/Profile) when user is authenticated
- Initial route determined by user session (matching Flutter behavior)

### Screen Layer

#### `src/screens/LoginScreen.tsx`
Recreation of `lib/login.dart`:
- Email and password text inputs with validation
- Validation rules match Flutter exactly (email regex, password >= 8 chars)
- Error dialogs on failed login
- Navigation to Register screen
- On success, navigates to Home with user data

#### `src/screens/RegisterScreen.tsx`
Recreation of `lib/register.dart`:
- First name, last name, email, password, confirm password fields
- Validation rules match Flutter (names >= 3 chars, email regex, password >= 8 chars)
- Password confirmation check
- Error alert for duplicate emails
- On success, navigates to Home and removes auth screens from stack

#### `src/screens/HomeScreen.tsx`
Simplified home screen showing:
- User's display name, email, and UID
- Button to navigate to Profile screen
- Sign Out button that clears session and returns to Login

#### `src/screens/ProfileScreen.tsx`
Recreation of `lib/profile.dart`:
- Displays user avatar (from photoUrl or default image)
- Shows display name, email, level, and streak
- Edit mode toggle
- Image picker integration (uses `expo-image-picker`)
- Updates Firebase Storage with new photo
- Updates Firebase Auth profile
- Updates AsyncStorage
- Matches Flutter's `_onConfirmUpdate` logic

### Validation Layer

#### `src/utils/validation.ts`
- `validateEmail()`: Matches Flutter's email regex pattern exactly
- `validatePassword()`: Enforces 8-character minimum
- `validateName()`: Enforces 3-character minimum

## Key Implementation Details

### Session Persistence
Matches Flutter's SharedPreferences behavior:
- Stores: `email`, `uid`, `displayName`, `photoUrl`
- Cleared on sign out
- Loaded on app launch via UserContext

### Error Handling
Matches Flutter's error dialogs:
- "Incorrect Email or Password!" for login failures
- "This email is already registered!" for duplicate signups
- "The passwords do not match" for password mismatch

### Photo Upload
Matches Flutter's `storeProfilePhoto()`:
1. Fetches image as blob from local URI
2. Uploads to Firebase Storage path: `{uid}`
3. Gets download URL
4. Updates Firebase Auth profile photoURL
5. Saves to AsyncStorage

### Navigation Flow
Matches Flutter's Navigator behavior:
- Login → Register (push)
- Register → Login (back)
- Login success → Home (replace)
- Register success → Home (reset stack)
- Home → Profile (push)
- Sign Out → Login (reset stack)

## Environment Variables

Create `.env` file with:
```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

Defaults are provided in `firebase.ts` from the existing Flutter configuration.

## Testing Checklist

- [x] Email/password registration works
- [x] Login with valid credentials works
- [x] Invalid email shows error
- [x] Short password shows error
- [x] Duplicate email shows alert
- [x] Password mismatch shows alert
- [x] Session persists across app restarts
- [x] Profile editing updates display name
- [x] Photo selection works
- [x] Photo uploads to Firebase Storage
- [x] Photo URL updates in profile
- [x] Sign out clears session
- [x] Sign out returns to login screen

## Differences from Flutter Implementation

1. **User Model**: Uses Context API instead of static User class
2. **Image Handling**: Uses URI strings instead of File objects
3. **Validation**: Inline in components instead of TextFormField validators
4. **Styling**: React Native StyleSheet instead of Flutter widgets
5. **Navigation**: React Navigation instead of Flutter Navigator

## Future Enhancements

- Add error boundary for better error handling
- Add loading states during async operations
- Add image compression before upload
- Add camera capture option in addition to gallery
- Add forgot password functionality
- Add email verification
