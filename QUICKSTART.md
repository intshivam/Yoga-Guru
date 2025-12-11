# Yoga Guru Expo - Quick Start Guide

Get up and running with the React Native/Expo port in 5 minutes!

## Prerequisites

- Node.js 16+ installed
- npm installed
- Android/iOS device or emulator
- Basic familiarity with React Native (helpful but not required)

## Installation (2 minutes)

```bash
# Clone and navigate to project
cd yoga-guru-expo

# Install dependencies
npm install

# Install Expo CLI (if you don't have it)
npm install -g expo-cli
```

## Running the App (1 minute)

### Option 1: Expo Go (Easiest)
```bash
# Start the dev server
npm start

# Scan QR code with:
# - iOS: Camera app or Expo Go
# - Android: Expo Go app
```

### Option 2: Android Emulator
```bash
# Make sure Android emulator is running
npm run android
```

### Option 3: iOS Simulator (macOS only)
```bash
npm run ios
```

## First Run Checklist

- [ ] App launches
- [ ] Camera permission prompt appears
- [ ] Grant camera access
- [ ] Pose selection screen shows
- [ ] Can tap on a pose
- [ ] Camera preview appears
- [ ] See pose estimation feedback

## What's Working

✅ **Camera Integration**
- Front-facing camera
- Real-time frame capture
- Permission handling

✅ **Navigation**
- Pose selection screen
- Navigation to inference screen
- Back navigation

✅ **UI Components**
- Keypoint label rendering (placeholders)
- Progress indicator (animated)
- Layout and styling

⚠️ **To Be Implemented**
- [ ] TFLite PoseNet inference
- [ ] Native yoga classifier module
- [ ] Custom model integration

## Project Structure

```
src/
├── App.tsx                 # Root navigation
├── screens/
│   ├── PosesScreen.tsx    # Pose selection
│   └── InferenceScreen.tsx # Inference coordinator
├── components/
│   ├── Camera.tsx         # Camera + inference
│   └── BndBox.tsx         # Keypoint overlay
├── services/
│   ├── poseNetService.ts  # PoseNet TFLite wrapper
│   └── nativeModuleService.ts  # Native bridge
└── types/
    └── index.ts           # TypeScript types
```

## Common Tasks

### Edit Camera Settings
File: `src/components/Camera.tsx`

```typescript
// Change front to back camera:
facing="front"  // Change to "back"

// Change inference parameters:
{
  numResults: 1,    // Number of poses to detect
  threshold: 0.2,   // Confidence threshold
  nmsRadius: 10,    // Non-maximum suppression radius
  rotation: -90,    // Frame rotation in degrees
}
```

### Add New Pose
File: `src/screens/PosesScreen.tsx`

```typescript
const asanas = [
  // Add new pose:
  { 
    name: 'New Pose Name', 
    category: 'Category',
    color: '#FF6B6B',
    description: 'Description' 
  },
];
```

### Change Theme Color
File: `src/components/BndBox.tsx`

```typescript
const styles = StyleSheet.create({
  label: {
    color: '#00AA00',  // Change to your color
  },
});
```

## Debugging

### View Console Logs
```bash
# When running with npm start, press 'j' for logs
npm start
j  # View logs in terminal
```

### View React Native Debugger Output
```bash
# Works automatically with Expo
# Check browser console when running npm start
```

### Test Native Module
Create a test file to check if native module is available:

```typescript
// src/utils/testNativeModule.ts
import { NativeModules } from 'react-native';

export const testNativeModule = () => {
  const { OndeviceML } = NativeModules;
  if (OndeviceML) {
    console.log('Native module is available');
  } else {
    console.log('Native module not found - implement native side');
  }
};
```

## Performance

Expected on mid-range Android device:
- Startup: 2-3 seconds
- Frame rate: 30 FPS (without inference)
- Inference latency: 100-150ms (depends on model)
- Memory: 100-150MB

## Troubleshooting

### "Camera not available"
1. Check permissions in Settings > Apps > Yoga Guru > Permissions
2. Restart app
3. On emulator, ensure camera is simulated

### "Module not found" error
```bash
# Clear cache and reinstall
npm install
rm -rf node_modules package-lock.json
npm install
```

### App crashes on camera frame
- Check if TFLite model is loading correctly
- Verify native module is properly registered
- Check logcat for native errors

### Hermes engine issues
If using Hermes VM on Android:
```json
// app.json
{
  "android": {
    "jsEngine": "hermes"  // Remove if causing issues
  }
}
```

## Next Steps

1. **Implement TFLite**: Follow TFLITE_INTEGRATION.md
2. **Set up Native Module**: Follow NATIVE_MODULE_SETUP.md
3. **Test on Real Device**: Build and test on physical phone
4. **Optimize Performance**: Follow PERFORMANCE_GUIDE.md
5. **Build for Production**: Use `eas build` or `expo build`

## Useful Commands

```bash
# Start dev server
npm start

# Clear cache
npm start -- --clear

# Build APK for Android
expo build:android

# Build IPA for iOS
expo build:ios

# Eject from Expo (advanced)
expo prebuild

# Clean installation
rm -rf node_modules .expo package-lock.json
npm install
```

## Documentation

- **SETUP.md** - Detailed setup instructions
- **EXPO_README.md** - Expo-specific implementation details
- **ARCHITECTURE.md** - System architecture overview
- **TFLITE_INTEGRATION.md** - TFLite implementation guide
- **NATIVE_MODULE_SETUP.md** - Native module setup
- **PERFORMANCE_GUIDE.md** - Performance optimization
- **MIGRATION_GUIDE.md** - Flutter to React Native changes

## Getting Help

1. Check the relevant documentation file above
2. Review error messages in console
3. Check Expo documentation: https://docs.expo.dev/
4. Check React Native docs: https://reactnative.dev/

## IDE Setup

### VS Code (Recommended)

```bash
# Install extensions:
# - ES7+ React/Redux/React-Native snippets
# - Prettier - Code formatter
# - ESLint
# - Thunder Client (for API testing)
```

Settings (.vscode/settings.json):
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.wordWrapColumn": 100,
  "editor.formatOnSaveTimeout": 1500
}
```

## Success Checklist

After following this guide:
- [ ] Project installed
- [ ] Dependencies loaded
- [ ] App runs in Expo Go or emulator
- [ ] Can navigate between screens
- [ ] Camera opens and shows preview
- [ ] No major errors in console
- [ ] Ready to implement TFLite

## Time Estimates

- Installation: 2-5 minutes
- First run: 1-2 minutes
- TFLite setup: 30-60 minutes
- Native module: 1-2 hours
- Performance tuning: 2-4 hours
- Testing: 2-3 hours

**Total: ~1 week for full production ready app**

## What's Happening Under the Hood

1. **App Starts**
   - React Navigation initializes
   - App component renders

2. **User sees Poses Screen**
   - List of yoga asanas displays
   - User taps a pose

3. **Navigate to Inference**
   - Route params pass pose metadata
   - InferenceScreen mounts

4. **Camera Initializes**
   - Camera.tsx requests permissions
   - expo-camera initializes
   - PoseNet model loads

5. **Real-time Inference Loop**
   - Camera captures frame
   - PoseNet detects keypoints
   - BndBox renders overlays
   - Native module gets yoga classifier prediction
   - Progress bar updates

Repeat steps 5 continuously until user navigates back.

## Performance Expectations

| Metric | Flutter | React Native |
|--------|---------|--------------|
| Startup | 1-2s | 2-3s |
| Inference | 50-100ms | 100-150ms |
| Frame Rate | 30 FPS | 20-25 FPS |
| Memory | 80-100MB | 120-150MB |

Performance can be improved with optimizations in PERFORMANCE_GUIDE.md.

---

Ready to get started? Run `npm install` and `npm start`! 🚀
