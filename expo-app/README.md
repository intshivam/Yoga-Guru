# Yoga Guru - Expo App

This is the Expo/React Native version of the Yoga Guru authentication system.

## Features

- Email/password authentication using Firebase
- User registration with first name and last name
- Login with validation
- Profile editing with display name and photo updates
- Profile photo upload to Firebase Storage
- Session persistence using AsyncStorage
- Sign out functionality

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure Firebase:
   - Copy `.env.example` to `.env`
   - Update the Firebase configuration values in `.env` with your Firebase project credentials

3. Run the app:
   ```bash
   # Start the development server
   npm start

   # Run on Android
   npm run android

   # Run on iOS
   npm run ios

   # Run on Web
   npm run web
   ```

## Project Structure

```
expo-app/
├── src/
│   ├── contexts/        # React contexts (UserContext)
│   ├── navigation/      # Navigation configuration
│   ├── screens/         # Screen components
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/        # Services (Auth, Firebase)
│   │   ├── firebase.ts
│   │   └── auth.ts
│   └── utils/           # Utility functions (validation)
├── assets/              # Images and assets
├── App.tsx              # Root component
└── package.json
```

## Authentication Flow

1. **Registration**: Users can sign up with email, password, first name, and last name
2. **Login**: Users can log in with email and password
3. **Session Persistence**: User data is stored in AsyncStorage and restored on app launch
4. **Profile Editing**: Users can update their display name and profile photo
5. **Sign Out**: Clears AsyncStorage and Firebase session

## Validation

- Email must be in valid format
- Password must be at least 8 characters long
- First and last names must be at least 3 characters long
- Confirm password must match password on registration
