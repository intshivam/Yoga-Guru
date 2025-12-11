# Build and Deployment Guide

This document provides detailed instructions for building, testing, and deploying the expo-yoga-classifier module.

## Table of Contents

1. [Development Setup](#development-setup)
2. [Building the Module](#building-the-module)
3. [Testing](#testing)
4. [Integration with Expo App](#integration-with-expo-app)
5. [Prebuild Requirements](#prebuild-requirements)
6. [Platform-Specific Builds](#platform-specific-builds)
7. [CI/CD Configuration](#cicd-configuration)
8. [Publishing](#publishing)
9. [Troubleshooting](#troubleshooting)

## Development Setup

### Prerequisites

Ensure you have the following installed:

- **Node.js**: 16.x or higher
- **npm** or **yarn**: Latest stable version
- **Expo CLI**: `npm install -g expo-cli`
- **Android Studio**: For Android development
- **Xcode**: 14.0+ (macOS only, for iOS development)
- **CocoaPods**: `sudo gem install cocoapods` (for iOS)

### Clone and Install

```bash
# Navigate to the module directory
cd expo-yoga-classifier

# Install dependencies
npm install

# Build TypeScript code
npm run build

# Build config plugin
npm run build:plugin
```

### Verify Installation

```bash
# Check build output exists
ls -la build/
ls -la plugin/build/

# Verify TypeScript types are generated
cat build/index.d.ts
```

## Building the Module

### TypeScript Compilation

The module uses `expo-module-scripts` for TypeScript compilation:

```bash
# Build the module source
npm run build

# Build the config plugin
npm run build:plugin

# Clean build artifacts
npm run clean
```

### File Structure After Build

```
expo-yoga-classifier/
  ├── build/              # Compiled TypeScript (module code)
  │   ├── index.js
  │   ├── index.d.ts
  │   ├── YogaClassifierModule.js
  │   └── YogaClassifierModule.d.ts
  ├── plugin/build/       # Compiled config plugin
  │   ├── index.js
  │   └── withYogaClassifierAssets.js
  ├── android/           # Native Android code (Kotlin)
  ├── ios/               # Native iOS code (Swift)
  └── src/               # TypeScript source files
```

## Testing

### Unit Tests

Create tests in your Expo app:

```typescript
// __tests__/yogaClassifier.test.ts
import { predictData, preloadModel } from 'expo-yoga-classifier';

describe('YogaClassifier', () => {
  it('should preload model', async () => {
    await expect(preloadModel('yoga_classifier')).resolves.not.toThrow();
  });

  it('should predict data', async () => {
    const keypoints = [/* test data */];
    const result = await predictData('yoga_classifier', keypoints);
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThanOrEqual(1);
  });
});
```

Run tests:

```bash
npm test
```

### Integration Testing

Use the provided test screen:

1. Copy `example/TestScreen.tsx` to your Expo app
2. Add it to your navigation:

```typescript
import TestScreen from './screens/TestScreen';

// In your navigator
<Stack.Screen name="Test" component={TestScreen} />
```

3. Run the app and test:
   - Model loading
   - Predictions with sample data
   - Performance metrics

### Manual Testing Checklist

- [ ] Model preloading works
- [ ] Predictions return values 0-1
- [ ] Correct poses return high accuracy (>0.5)
- [ ] Incorrect poses return low accuracy (<0.5)
- [ ] Multiple models can be loaded
- [ ] Models can be unloaded
- [ ] Performance is acceptable (<100ms per prediction)
- [ ] Memory usage is stable

## Integration with Expo App

### Step 1: Install the Module

In your Expo app directory:

```bash
# Local installation (development)
npm install file:../expo-yoga-classifier

# Or from npm (if published)
npm install expo-yoga-classifier
```

### Step 2: Configure app.json

```json
{
  "expo": {
    "name": "YogaGuru",
    "slug": "yoga-guru",
    "plugins": [
      [
        "expo-yoga-classifier",
        {
          "modelsPath": "assets/models"
        }
      ]
    ]
  }
}
```

### Step 3: Add Model Files

```bash
# Create assets directory
mkdir -p assets/models

# Copy model files
cp /path/to/yoga_classifier.tflite assets/models/
```

### Step 4: Use in Code

```typescript
import { predictData } from 'expo-yoga-classifier';

const accuracy = await predictData('yoga_classifier', keypoints);
```

## Prebuild Requirements

### What is Prebuild?

`expo prebuild` generates native Android and iOS projects from your Expo configuration, including:
- Config plugin modifications
- Asset bundling
- Native module linking

### Running Prebuild

```bash
# Clean prebuild (recommended)
expo prebuild --clean

# Platform-specific
expo prebuild --platform android
expo prebuild --platform ios
```

### What the Config Plugin Does

The plugin automatically:
1. **Android**: Copies `.tflite` files to `android/app/src/main/assets/`
2. **iOS**: Copies `.tflite` files to Xcode project and adds them as resources
3. Logs the process for debugging

### Verifying Assets

After prebuild:

```bash
# Android
ls -la android/app/src/main/assets/
# Should show: yoga_classifier.tflite, etc.

# iOS
ls -la ios/YourApp/Supporting/
# Should show: yoga_classifier.tflite, etc.
```

## Platform-Specific Builds

### Android

#### Development Build

```bash
# Using Expo
expo prebuild --platform android
cd android
./gradlew assembleDebug

# Install on device
adb install app/build/outputs/apk/debug/app-debug.apk
```

#### Production Build

```bash
# Using EAS Build
eas build --platform android --profile production

# Or local build
cd android
./gradlew bundleRelease
```

#### Gradle Configuration

The module's `build.gradle` includes:

```gradle
dependencies {
  implementation 'org.tensorflow:tensorflow-lite:2.13.0'
  implementation 'org.tensorflow:tensorflow-lite-support:0.4.4'
}
```

This is automatically included when the module is linked.

### iOS

#### Development Build

```bash
# Using Expo
expo prebuild --platform ios
cd ios
pod install

# Build with Xcode
open YourApp.xcworkspace
# Then build in Xcode (Cmd+B)
```

#### Production Build

```bash
# Using EAS Build
eas build --platform ios --profile production

# Or local build with Xcode
cd ios
xcodebuild -workspace YourApp.xcworkspace \
           -scheme YourApp \
           -configuration Release \
           archive
```

#### CocoaPods

The module's Podspec includes:

```ruby
s.dependency 'TensorFlowLiteSwift', '~> 2.13.0'
```

This is automatically installed with `pod install`.

## CI/CD Configuration

### GitHub Actions

Example workflow for CI:

```yaml
# .github/workflows/build.yml
name: Build and Test

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: macos-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: |
          cd expo-yoga-classifier
          npm install

      - name: Build module
        run: |
          cd expo-yoga-classifier
          npm run build
          npm run build:plugin

      - name: Run tests
        run: |
          cd expo-yoga-classifier
          npm test

      - name: Build Android
        run: |
          npx expo prebuild --platform android
          cd android
          ./gradlew assembleDebug

      - name: Build iOS
        run: |
          npx expo prebuild --platform ios
          cd ios
          pod install
          xcodebuild -workspace YourApp.xcworkspace \
                     -scheme YourApp \
                     -sdk iphonesimulator \
                     build
```

### EAS Build Configuration

Create `eas.json`:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {
      "autoIncrement": true
    }
  }
}
```

Build with EAS:

```bash
# Development build
eas build --profile development --platform all

# Production build
eas build --profile production --platform all
```

## Publishing

### To npm

1. **Ensure build is clean:**
   ```bash
   npm run clean
   npm run build
   npm run build:plugin
   ```

2. **Update version:**
   ```bash
   npm version patch  # or minor, or major
   ```

3. **Publish:**
   ```bash
   npm publish
   ```

### To GitHub Packages

1. **Configure .npmrc:**
   ```
   @your-org:registry=https://npm.pkg.github.com
   ```

2. **Update package.json:**
   ```json
   {
     "name": "@your-org/expo-yoga-classifier",
     "repository": {
       "type": "git",
       "url": "https://github.com/your-org/yoga-guru.git"
     }
   }
   ```

3. **Publish:**
   ```bash
   npm publish
   ```

## Troubleshooting

### Build Errors

#### "Module not found: expo-modules-core"

**Solution:**
```bash
cd expo-yoga-classifier
npm install --save-peer expo-modules-core
```

#### Android: "Could not resolve org.tensorflow:tensorflow-lite"

**Solution:**
```bash
cd android
./gradlew --refresh-dependencies
```

#### iOS: "Pod not found: TensorFlowLiteSwift"

**Solution:**
```bash
cd ios
pod install --repo-update
```

### Prebuild Issues

#### Assets not copying

**Debug:**
```bash
# Check config plugin logs
expo prebuild --clean 2>&1 | grep YogaClassifier
```

**Solution:**
- Verify `modelsPath` in app.json
- Ensure .tflite files exist
- Check file permissions

#### "Config plugin not found"

**Solution:**
```bash
# Rebuild plugin
cd expo-yoga-classifier
npm run build:plugin

# Reinstall in app
cd ../your-expo-app
npm install file:../expo-yoga-classifier
```

### Runtime Errors

#### "Model file not found"

**Solution:**
1. Run `expo prebuild --clean`
2. Verify assets are in native projects
3. Check model file name matches (without .tflite)

#### "Failed to predict data"

**Solution:**
1. Check keypoints array length
2. Verify model input shape
3. Ensure model is loaded

### Performance Issues

#### Slow first prediction

**Solution:**
Use `preloadModel()` at app startup:
```typescript
useEffect(() => {
  preloadModel('yoga_classifier');
}, []);
```

#### Memory leaks

**Solution:**
Unload models when not needed:
```typescript
useEffect(() => {
  return () => {
    unloadModel('yoga_classifier');
  };
}, []);
```

## Environment Variables

For CI/CD, you may need:

```bash
# Android
export ANDROID_HOME=/path/to/android-sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME

# iOS
export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
```

## Validation Checklist

Before deploying:

- [ ] TypeScript builds without errors
- [ ] Config plugin builds successfully
- [ ] Android build completes
- [ ] iOS build completes
- [ ] Models load correctly on Android
- [ ] Models load correctly on iOS
- [ ] Predictions return expected values
- [ ] Tests pass
- [ ] Documentation is up to date
- [ ] Version is bumped in package.json
- [ ] CHANGELOG is updated

## Support

For build issues:
- Check this guide
- Review logs carefully
- Test on clean project
- Open GitHub issue with logs

For questions:
- See README.md for API docs
- See INTEGRATION.md for usage examples
- Check GitHub Discussions
