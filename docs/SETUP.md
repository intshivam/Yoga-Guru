# Yoga Guru Expo - Setup Guide

## Prerequisites

- Node.js 16 or higher
- npm or yarn
- Expo CLI
- Android development environment (for Android builds)
- Xcode (for iOS builds on macOS)

## Installation

### 1. Clone and Install Dependencies

```bash
cd yoga-guru-expo
npm install
```

### 2. Install Expo CLI (if not already installed)

```bash
npm install -g expo-cli
```

### 3. Start the Development Server

```bash
npm start
```

This will start the Expo development server and display a QR code you can scan with the Expo Go app.

## Running the App

### Option A: Expo Go App (Easiest for Development)

1. Install the "Expo Go" app on your mobile device
2. Run `npm start`
3. Scan the QR code with your device
4. App will load and reload automatically on save

### Option B: Android Emulator

```bash
npm run android
```

This builds and installs the app in the Android emulator.

### Option C: iOS Simulator (macOS only)

```bash
npm run ios
```

This builds and installs the app in the iOS simulator.

### Option D: Web

```bash
npm run web
```

This runs the app in a web browser (limited camera functionality).

## Development Workflow

### Hot Reload
Changes to JS/TS code will automatically reload:
- Save a file
- Watch the terminal for rebuild confirmation
- App reloads on device

### Native Module Changes
If you modify native code:

#### Android
```bash
# Clear cache and rebuild
rm -rf android/build
npm run android
```

#### iOS
```bash
# Clean build
rm -rf ios/Pods
npm run ios
```

## Build for Production

### Android APK
```bash
expo build:android
```

### Android App Bundle (for Google Play)
```bash
expo build:android -t app-bundle
```

### iOS IPA
```bash
expo build:ios
```

## File Structure

```
.
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Camera.tsx     # Camera component with PoseNet
│   │   └── BndBox.tsx     # Keypoint overlay component
│   ├── screens/           # Screen components
│   │   ├── PosesScreen.tsx
│   │   └── InferenceScreen.tsx
│   ├── services/          # Business logic services
│   │   ├── poseNetService.ts
│   │   └── nativeModuleService.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   └── App.tsx            # Root app component
├── app.json               # Expo configuration
├── package.json           # NPM dependencies
├── tsconfig.json          # TypeScript configuration
├── babel.config.js        # Babel configuration
├── EXPO_README.md         # Detailed Expo implementation docs
└── docs/                  # Additional documentation
    ├── SETUP.md          # This file
    └── NATIVE_MODULE_SETUP.md  # Native module setup guide
```

## Configuration

### Camera Permissions

Permissions are handled automatically via the Expo config plugin in `app.json`. The app will request camera permission on first launch.

### TensorFlow Lite Models

Place TFLite models in `assets/models/`:
- `posenet_mv1_075_float_from_checkpoints.tflite` - PoseNet model
- `*.tflite` - Custom yoga classifier models

### App Icons and Splash Screen

Update `app.json` to customize:
- App icon
- Splash screen
- Display name
- App colors

## Troubleshooting

### Camera permission denied

**iOS**: Go to Settings > Yoga Guru > Camera and allow access

**Android**: Go to Settings > Apps > Yoga Guru > Permissions > Camera and allow access

### Models not found

Ensure model files are placed in `assets/models/` with exact filenames matching your code references.

### Native module not loading

1. Check `adb logcat` on Android for errors
2. Verify native code compilation succeeded
3. Ensure package is registered in MainApplication.java (Android) or info.plist (iOS)

### TensorFlow Lite not working

1. Verify TFLite dependencies are installed
2. Check model format is TFLite v3
3. Verify model input/output shapes match your code

### Performance issues

1. Enable Hermes VM in `app.json`:
   ```json
   {
     "android": {
       "jsEngine": "hermes"
     }
   }
   ```

2. Use `runOnJS` for expensive JS operations in camera loop

3. Reduce inference frequency or use frame skipping

## Type Checking

```bash
npm run type-check
```

This runs TypeScript compiler without generating files.

## Linting

```bash
npm run lint
```

To automatically fix issues:
```bash
npm run lint -- --fix
```

## Advanced Configuration

### Environment Variables

Create `.env.local`:
```
EXPO_DEVICE_SIMULATOR=true
EXPO_SDK_VERSION=50
```

### Custom Native Module Configuration

See `docs/NATIVE_MODULE_SETUP.md` for detailed native module setup.

### EAS Build (Expo Application Services)

For cloud builds:

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure project
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

## Performance Monitoring

Add performance logging to monitor real-time performance:

```typescript
// In Camera.tsx
const startTime = performance.now();
// ... inference code ...
const duration = performance.now() - startTime;
console.log(`Inference took ${duration.toFixed(2)}ms`);
```

## Testing

While Expo doesn't have built-in testing framework setup, you can add:

```bash
npm install --save-dev jest @testing-library/react-native
```

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [TensorFlow Lite](https://www.tensorflow.org/lite)
- [Reanimated Documentation](https://docs.swmansion.com/react-native-reanimated/)

## Support

For issues:
1. Check Expo documentation
2. Review native module setup guide
3. Check console logs for errors
4. Refer to EXPO_README.md for implementation details
