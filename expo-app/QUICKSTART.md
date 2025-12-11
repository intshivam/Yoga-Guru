# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Expo Go app on your mobile device (for testing)
- Firebase project with Authentication and Storage enabled

## Setup Steps

### 1. Install Dependencies

```bash
cd expo-app
npm install
```

### 2. Firebase Configuration

The app is pre-configured with the Firebase project from the Flutter app (`yoga-guru-1`). If you need to use a different Firebase project:

1. Copy `.env.example` to `.env`
2. Update the values with your Firebase project credentials
3. Or modify the hardcoded values in `src/services/firebase.ts`

### 3. Firebase Console Setup

Ensure your Firebase project has:
- **Authentication** enabled with Email/Password provider
- **Cloud Storage** enabled
- Storage rules allow authenticated users to read/write their own files

### 4. Run the App

```bash
# Start the development server
npm start

# Or run on specific platform
npm run android  # Android
npm run ios      # iOS (requires macOS)
npm run web      # Web browser
```

### 5. Test the App

1. Scan the QR code with Expo Go app
2. Test registration flow:
   - Enter first name, last name, email, password
   - Confirm password
   - Tap Register
3. Test login flow:
   - Enter email and password
   - Tap Login
4. Test profile editing:
   - Tap "Edit Profile" on Home screen
   - Tap edit icon
   - Change display name
   - Select new profile photo
   - Tap Save
5. Test session persistence:
   - Close and reopen the app
   - Should stay logged in
6. Test sign out:
   - Tap Sign Out on Home screen
   - Should return to Login screen

## Validation Rules

- **Email**: Must be valid email format
- **Password**: Minimum 8 characters
- **First Name**: Minimum 3 characters
- **Last Name**: Minimum 3 characters
- **Confirm Password**: Must match password

## Error Messages

- Login failure: "Incorrect Email or Password!"
- Duplicate email: "This email is already registered!"
- Password mismatch: "The passwords do not match"

## Troubleshooting

### Firebase Connection Issues
- Check internet connection
- Verify Firebase configuration in `.env` or `firebase.ts`
- Check Firebase Console for enabled services

### Image Upload Issues
- Grant photo library permissions when prompted
- Check Firebase Storage rules
- Verify Storage bucket is configured

### Build Errors
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Expo cache: `npx expo start --clear`

## Next Steps

- Integrate with existing Yoga Guru features (pose detection, etc.)
- Add more screens (pose library, difficulty levels, etc.)
- Implement forgot password flow
- Add email verification
- Add social authentication (Google, Facebook, etc.)
