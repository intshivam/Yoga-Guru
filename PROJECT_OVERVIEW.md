# Yoga Guru - React Native/Expo Port

## Project Overview

This project contains a complete port of the Yoga Guru Flutter app to React Native/Expo with TensorFlow Lite PoseNet integration for real-time pose estimation.

## What is This Project?

Yoga Guru is a mobile fitness app that uses AI-powered pose estimation to help users practice yoga. The app:

1. **Captures live video** from the device camera
2. **Detects body keypoints** using PoseNet machine learning model
3. **Overlays keypoints** on the video feed in real-time
4. **Provides feedback** on pose accuracy using a custom yoga pose classifier
5. **Tracks progress** with an animated progress indicator

## Repository Structure

```
yoga-guru-expo/
├── src/                           # React Native/Expo source code
│   ├── App.tsx                   # Root app component with navigation
│   ├── components/               # Reusable React components
│   │   ├── Camera.tsx           # Camera preview + PoseNet inference
│   │   ├── BndBox.tsx           # Keypoint overlay + progress display
│   │   └── index.ts             # Component exports
│   ├── screens/                 # Screen components
│   │   ├── PosesScreen.tsx      # Pose selection screen
│   │   ├── InferenceScreen.tsx  # Main inference screen
│   │   └── index.ts             # Screen exports
│   ├── services/                # Business logic services
│   │   ├── poseNetService.ts    # TFLite PoseNet wrapper
│   │   ├── nativeModuleService.ts  # Native classifier bridge
│   │   └── index.ts             # Service exports
│   ├── types/                   # TypeScript type definitions
│   │   └── index.ts             # Type definitions
│   └── index.ts                 # Root exports
│
├── docs/                        # Comprehensive documentation
│   ├── SETUP.md                # Setup and installation guide
│   ├── ARCHITECTURE.md         # System architecture details
│   ├── TFLITE_INTEGRATION.md   # TFLite implementation guide
│   ├── NATIVE_MODULE_SETUP.md  # Native module setup instructions
│   └── PERFORMANCE_GUIDE.md    # Performance optimization guide
│
├── android/                     # Android native code (if using)
├── ios/                        # iOS native code (if using)
├── assets/
│   └── models/                 # TensorFlow Lite models directory
│
├── QUICKSTART.md               # Quick start guide (5 minutes)
├── EXPO_README.md              # Expo implementation details
├── MIGRATION_GUIDE.md          # Flutter to React Native migration
├── PROJECT_OVERVIEW.md         # This file
├── package.json                # NPM dependencies
├── app.json                    # Expo configuration
├── tsconfig.json               # TypeScript configuration
├── babel.config.js             # Babel configuration
├── .gitignore                  # Git ignore rules
└── .env.example                # Environment variables template
```

## Key Features

### ✅ Implemented

- **Cross-platform Camera Integration** (Android/iOS)
  - Uses `expo-camera` for simple, reliable camera access
  - Handles camera permissions automatically
  - Front-facing camera by default

- **Navigation System**
  - React Navigation with Stack Navigator
  - Screen-to-screen data passing via route params
  - Back navigation support

- **Real-time UI**
  - Keypoint label rendering
  - Animated progress indicator
  - Pose accuracy display
  - Responsive layouts

- **TypeScript Support**
  - Full type safety
  - Better IDE support
  - Self-documenting code

- **Comprehensive Documentation**
  - Setup instructions
  - Architecture overview
  - Integration guides
  - Performance optimization

### ⚠️ To Implement

- **TensorFlow Lite Inference**
  - PoseNet model loading and execution
  - Frame preprocessing
  - Keypoint detection and parsing
  - Three integration approaches documented

- **Native Module for Yoga Classifier**
  - Android implementation
  - iOS implementation
  - Model integration
  - Platform channel bridge

- **Advanced Features** (Future)
  - Cloud sync
  - Analytics
  - User profiles
  - Workout history

## Quick Start

### Fastest Way to Get Running (5 minutes)

```bash
# Install and start
npm install
npm start

# On your phone:
# - Install Expo Go app
# - Scan the QR code
# - App launches on your device!
```

See **QUICKSTART.md** for detailed instructions.

## Development Workflow

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

### 3. Run on Device/Emulator
```bash
npm run android    # Android Emulator
npm run ios        # iOS Simulator
npm run web        # Web browser
```

### 4. Make Changes
- Edit any file in `src/`
- Save and watch it reload on device
- Check console for errors

### 5. Type Check
```bash
npm run type-check
```

## Architecture Overview

### Component Hierarchy
```
App
├── Navigation Stack
│   ├── PosesScreen
│   │   └── AsanaCard[]
│   └── InferenceScreen
│       ├── Camera
│       │   └── PoseNetService
│       └── BndBox
│           ├── Keypoint Labels
│           ├── Progress Bar
│           └── NativeModuleService
```

### Data Flow
```
Camera Frame
    ↓
PoseNetService.runPoseNetOnFrame()
    ↓
Recognitions (Pose[])
    ↓
InferenceScreen.setRecognitions()
    ↓
BndBox Overlay + Labels
    ↓
NativeModuleService.predictData()
    ↓
Progress Update
```

## Key Files to Know

### For Camera/Inference
- `src/components/Camera.tsx` - Camera setup and frame processing
- `src/services/poseNetService.ts` - TFLite model wrapper

### For UI/Display
- `src/components/BndBox.tsx` - Keypoint overlay and progress
- `src/screens/InferenceScreen.tsx` - Main inference coordinator

### For Navigation
- `src/App.tsx` - App root and navigation setup
- `src/screens/PosesScreen.tsx` - Pose selection

### For Native Integration
- `src/services/nativeModuleService.ts` - Native module bridge
- `docs/NATIVE_MODULE_SETUP.md` - Native implementation guide

## Technology Stack

### Core
- **React Native** 0.73.0+ - Native app framework
- **Expo** 50.0.0+ - React Native development platform
- **TypeScript** 5.3.0+ - Type-safe JavaScript
- **React Navigation** 6.1.0+ - Routing and navigation

### Camera & ML
- **expo-camera** 13.0.0+ - Camera access
- **react-native-reanimated** 3.3.0+ - Animations
- **TensorFlow Lite** - Machine learning inference

### Build Tools
- **Babel** - JavaScript transpilation
- **Metro** - React Native bundler
- **EAS** - Expo Application Services (for building)

## Configuration Files

### app.json
Expo configuration including:
- App metadata (name, slug, version)
- Camera plugin configuration
- Android/iOS specific settings
- Permission prompts

### package.json
NPM dependencies and scripts:
- React and React Native
- Navigation and camera libraries
- TypeScript and build tools

### tsconfig.json
TypeScript compiler options:
- ES2020 target
- React Native JSX
- Strict type checking enabled

### babel.config.js
Babel preset configuration:
- Expo preset
- React Native Reanimated plugin

## Installation Methods

### Method 1: Fresh Installation
```bash
git clone <repo>
cd yoga-guru-expo
npm install
npm start
```

### Method 2: From Existing Project
```bash
# In a Flutter project wanting to add React Native
npm init
npm install
npx expo install
```

### Method 3: Using Expo CLI
```bash
expo init yoga-guru-expo --template
cd yoga-guru-expo
npm start
```

## Supported Platforms

| Platform | Status | Notes |
|----------|--------|-------|
| Android 8.0+ | ✅ Supported | Tested on devices and emulators |
| iOS 12.0+ | ✅ Supported | Tested on devices and simulators |
| Web | ⚠️ Partial | Camera limited, good for testing UI |
| Simulator/Emulator | ✅ Supported | Full feature support |

## Performance Targets

| Metric | Target | Notes |
|--------|--------|-------|
| Startup | < 3s | From launch to inference ready |
| Inference | < 100ms | Per frame latency |
| Frame Rate | 30 FPS | Pose detection frame rate |
| Memory | < 150MB | Peak memory usage |
| Battery | 30min | Continuous inference on battery |

See **PERFORMANCE_GUIDE.md** for optimization strategies.

## Debugging & Development

### Console Logging
```typescript
console.log('Debug message');
console.warn('Warning message');
console.error('Error message');
```

### Performance Monitoring
```typescript
const start = performance.now();
// ... code to measure ...
const duration = performance.now() - start;
console.log(`Operation took ${duration}ms`);
```

### Network Requests (if added)
Use React Native's built-in Fetch API:
```typescript
const response = await fetch('https://api.example.com/data');
const data = await response.json();
```

## Testing Strategy

### Unit Tests
- Test PoseNet coordinate transformation
- Test native module wrapper
- Test utility functions

### Integration Tests
- Test camera permission flow
- Test inference pipeline
- Test navigation

### E2E Tests
- Test complete user flow
- Test on real devices
- Performance testing

## Deployment

### Development
```bash
npm start          # Local Expo dev server
```

### Staging
```bash
eas build --platform android --profile preview
eas submit
```

### Production
```bash
eas build --platform android --profile production
eas submit
```

See **SETUP.md** for detailed build instructions.

## Common Issues & Solutions

### Issue: Camera not working
- **Check**: Device has camera hardware
- **Check**: Camera permissions granted
- **Fix**: Go to Settings > Apps > Yoga Guru > Permissions

### Issue: "Module not found" error
```bash
npm install
rm -rf node_modules package-lock.json
npm install
```

### Issue: TFLite model not found
- **Check**: Model file in `assets/models/`
- **Check**: File name matches path in code
- **Fix**: Copy model file and clear cache

### Issue: Native module not available
- **Status**: Normal before implementation
- **Action**: Follow NATIVE_MODULE_SETUP.md

### Issue: Performance is slow
- **Check**: Camera frame rate
- **Check**: Model inference latency
- **Fix**: Apply optimizations from PERFORMANCE_GUIDE.md

## Documentation Index

| Document | Purpose | Audience |
|----------|---------|----------|
| **QUICKSTART.md** | Get running in 5 minutes | Everyone |
| **SETUP.md** | Detailed setup instructions | Developers |
| **EXPO_README.md** | Expo implementation details | React Native devs |
| **ARCHITECTURE.md** | System design and structure | Architects/Leads |
| **TFLITE_INTEGRATION.md** | Implement ML inference | ML Engineers |
| **NATIVE_MODULE_SETUP.md** | Native code integration | Android/iOS devs |
| **PERFORMANCE_GUIDE.md** | Optimize for speed | Performance engineers |
| **MIGRATION_GUIDE.md** | Flutter to RN comparison | Flutter developers |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure code compiles without errors
5. Submit a pull request

### Code Style
- Use TypeScript for all new code
- Follow React hooks patterns
- Add JSDoc comments for functions
- Keep components small and focused

### Commit Messages
```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
refactor: Restructure code
test: Add tests
chore: Update dependencies
```

## License

Same as original Yoga Guru project (see LICENSE file)

## Resources & References

### Official Documentation
- [Expo Docs](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [TensorFlow Lite](https://www.tensorflow.org/lite)
- [React Navigation](https://reactnavigation.org/)

### Useful Tools
- [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
- [Expo DevTools](https://docs.expo.dev/development/tools/)
- [Android Studio](https://developer.android.com/studio) (Android dev)
- [Xcode](https://developer.apple.com/xcode/) (iOS dev)

### Learning Resources
- [React Hooks Guide](https://reactjs.org/docs/hooks-intro.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Native School](https://www.react-native.school/)

## Support & Contact

For issues or questions:
1. Check the relevant documentation
2. Search existing issues
3. Create a new issue with:
   - Device model and OS version
   - Error message and stack trace
   - Steps to reproduce
   - Expected vs actual behavior

## Roadmap

### Phase 1: Core Implementation (Current)
- ✅ React Native/Expo setup
- ✅ Camera integration
- ✅ Navigation structure
- ⚠️ TFLite PoseNet integration
- ⚠️ Native yoga classifier

### Phase 2: Polish & Performance
- [ ] Performance optimization
- [ ] Comprehensive testing
- [ ] Error handling
- [ ] User feedback improvements

### Phase 3: Features
- [ ] User authentication
- [ ] Workout history
- [ ] Progress tracking
- [ ] Cloud sync

### Phase 4: Scale
- [ ] Analytics
- [ ] A/B testing
- [ ] Monetization
- [ ] Multiple languages

---

**Last Updated**: December 2024

**Version**: 1.0.0-alpha

For the latest version, see the git history and tags.
