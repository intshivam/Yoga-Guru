# Integration Guide: Migrating from Flutter to Expo

This guide explains how to integrate the `expo-yoga-classifier` module into your Expo/React Native app, replacing the Flutter MethodChannel implementation.

## Table of Contents

1. [Overview](#overview)
2. [Setup](#setup)
3. [Migration Steps](#migration-steps)
4. [API Comparison](#api-comparison)
5. [Component Examples](#component-examples)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)

## Overview

The `expo-yoga-classifier` module provides the same functionality as the Flutter MethodChannel implementation, allowing you to run TensorFlow Lite models for yoga pose classification. The key differences are:

- **Direct JavaScript API** instead of platform channels
- **Promise-based async/await** pattern
- **TypeScript support** with full type definitions
- **Cross-platform** (Android and iOS) with a single codebase
- **Model preloading** for better performance

## Setup

### 1. Install the Module

If using in a monorepo or local development:

```bash
# In your Expo app directory
npm install file:../expo-yoga-classifier

# Or with yarn
yarn add file:../expo-yoga-classifier
```

### 2. Configure the Plugin

Add the config plugin to your `app.json`:

```json
{
  "expo": {
    "name": "YogaGuru",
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

### 3. Copy Model Files

Ensure your `.tflite` model files are in the `assets/models` directory:

```
your-expo-app/
  ├── assets/
  │   └── models/
  │       ├── yoga_classifier.tflite
  │       ├── warrior_pose.tflite
  │       └── tree_pose.tflite
  ├── app.json
  └── package.json
```

### 4. Prebuild Native Projects

Run `expo prebuild` to generate native projects with bundled assets:

```bash
expo prebuild --clean
```

## Migration Steps

### Step 1: Replace Flutter MethodChannel Calls

**Flutter (lib/bndbox.dart):**
```dart
static const platform = const MethodChannel('ondeviceML');

final double result = await platform.invokeMethod('predictData', {
  "model": customModel,
  "arg": poses,
});
```

**Expo/React Native:**
```typescript
import { predictData } from 'expo-yoga-classifier';

const result = await predictData(customModel, poses);
```

### Step 2: Update Component Structure

**Flutter Widget → React Component**

The Flutter `BndBox` widget becomes a React component. See the full example in `example/BndBox.tsx`.

Key changes:
- `StatelessWidget` → `React.FC<Props>`
- `@override Widget build()` → `return (<View>...</View>)`
- `setState()` → `useState()` hook
- `ListView` → `FlatList` or `.map()`

### Step 3: Handle State Management

**Flutter:**
```dart
List<dynamic> _inputArr = [];
String _label = 'Wrong Pose';
double _percent = 0;
double _counter = 0;
```

**React:**
```typescript
const [inputArr, setInputArr] = useState<number[]>([]);
const [label, setLabel] = useState('Wrong Pose');
const [percent, setPercent] = useState(0);
const [counter, setCounter] = useState(0);
```

### Step 4: Implement Async Predictions

**Flutter:**
```dart
Future<void> _getPrediction(List<double> poses) async {
  try {
    final double result = await platform.invokeMethod('predictData', {
      "model": customModel,
      "arg": poses,
    });
    _percent = result;
    _label = result < 0.5 ? "Wrong Pose" : (result * 100).toStringAsFixed(0) + "%";
    updateCounter(_percent);
  } on PlatformException catch (e) {
    return e.message;
  }
}
```

**React:**
```typescript
const getPrediction = async (poses: number[]) => {
  try {
    const result = await predictData(customModel, poses);
    setPercent(result);
    const newLabel = result < 0.5 
      ? 'Wrong Pose' 
      : `${(result * 100).toFixed(0)}%`;
    setLabel(newLabel);
    updateCounter(result);
  } catch (error) {
    console.error('Prediction error:', error);
  }
};
```

## API Comparison

### Methods

| Flutter | Expo | Description |
|---------|------|-------------|
| `platform.invokeMethod('predictData', {...})` | `predictData(model, keypoints)` | Run inference |
| N/A | `preloadModel(model)` | Preload model |
| N/A | `unloadModel(model)` | Unload model |

### Parameters

| Parameter | Flutter Type | Expo Type | Notes |
|-----------|--------------|-----------|-------|
| `model` | `String` | `string` | Model name without .tflite |
| `arg` / `keypoints` | `List<double>` | `number[]` | Keypoint coordinates |
| Return value | `double` | `Promise<number>` | Accuracy 0-1 |

## Component Examples

### Basic Usage

```typescript
import React, { useEffect } from 'react';
import { predictData, preloadModel } from 'expo-yoga-classifier';

function YogaPoseClassifier({ keypoints, modelName }) {
  const [accuracy, setAccuracy] = React.useState(0);

  useEffect(() => {
    // Preload model
    preloadModel(modelName);
  }, [modelName]);

  useEffect(() => {
    if (keypoints.length > 0) {
      predictData(modelName, keypoints)
        .then(setAccuracy)
        .catch(console.error);
    }
  }, [keypoints, modelName]);

  return (
    <Text>
      Accuracy: {(accuracy * 100).toFixed(1)}%
    </Text>
  );
}
```

### Using the Helper Class

The `YogaClassifierHelper` provides a more Flutter-like API:

```typescript
import { yogaClassifier } from './YogaClassifierHelper';

// Initialize
await yogaClassifier.initialize('yoga_classifier');

// Get prediction
const accuracy = await yogaClassifier.getPrediction('yoga_classifier', keypoints);

// Format label (matches Flutter logic)
const label = yogaClassifier.formatAccuracyLabel(accuracy);
// Returns: "Wrong Pose" or "85%" etc.

// Check if pose is correct
const isCorrect = yogaClassifier.isPoseCorrect(accuracy);
```

### Using the Custom Hook

```typescript
import { useYogaClassifier } from './YogaClassifierHelper';

function MyComponent() {
  const { isLoaded, error, predict, formatLabel } = useYogaClassifier('yoga_classifier');

  const handleKeypoints = async (keypoints: number[]) => {
    if (!isLoaded) return;
    
    try {
      const accuracy = await predict(keypoints);
      const label = formatLabel(accuracy);
      console.log(label); // "Wrong Pose" or "85%"
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View>
      {error && <Text>Error: {error.message}</Text>}
      {!isLoaded && <Text>Loading model...</Text>}
    </View>
  );
}
```

### Complete BndBox Component

See `example/BndBox.tsx` for the complete React Native implementation that matches the Flutter widget behavior.

## Testing

### Unit Testing

Create a test file to validate predictions:

```typescript
import { predictData, preloadModel } from 'expo-yoga-classifier';

describe('YogaClassifier', () => {
  beforeAll(async () => {
    await preloadModel('yoga_classifier');
  });

  it('should return accuracy between 0 and 1', async () => {
    const keypoints = [/* your test keypoints */];
    const accuracy = await predictData('yoga_classifier', keypoints);
    
    expect(accuracy).toBeGreaterThanOrEqual(0);
    expect(accuracy).toBeLessThanOrEqual(1);
  });

  it('should handle correct poses', async () => {
    const correctPoseKeypoints = [/* correct pose keypoints */];
    const accuracy = await predictData('yoga_classifier', correctPoseKeypoints);
    
    expect(accuracy).toBeGreaterThan(0.5);
  });

  it('should handle incorrect poses', async () => {
    const incorrectPoseKeypoints = [/* incorrect pose keypoints */];
    const accuracy = await predictData('yoga_classifier', incorrectPoseKeypoints);
    
    expect(accuracy).toBeLessThan(0.5);
  });
});
```

### Integration Testing

Use the provided test screen (`example/TestScreen.tsx`) to validate:

1. Model loading
2. Prediction accuracy
3. Performance (inference time)
4. Memory usage

Compare results with the Flutter implementation to ensure parity.

### Test Data Format

Keypoints should be in the same format as PoseNet output:

```typescript
// Example: 17 keypoints × 2 coordinates = 34 values
const keypoints = [
  0.5, 0.2,   // nose (x, y)
  0.45, 0.18, // left eye
  0.55, 0.18, // right eye
  // ... 14 more keypoints
];
```

## Troubleshooting

### Model Not Found

**Problem:** `Error: Failed to load model file: yoga_classifier.tflite`

**Solutions:**
1. Verify model file exists in `assets/models/`
2. Run `expo prebuild --clean`
3. Check config plugin configuration in `app.json`
4. For Android: Check `android/app/src/main/assets/`
5. For iOS: Check model is in Xcode project resources

### Build Errors

**Android:**

```bash
# Clear Gradle cache
cd android
./gradlew clean

# Rebuild
cd ..
expo prebuild
```

**iOS:**

```bash
# Clean pods
cd ios
rm -rf Pods Podfile.lock
pod install

# Rebuild
cd ..
expo prebuild
```

### Prediction Errors

**Problem:** Predictions return unexpected values

**Solutions:**
1. Verify keypoints array length matches model input
2. Ensure keypoints are normalized (typically 0-1)
3. Check model file is not corrupted
4. Compare input data with Flutter implementation

### Performance Issues

**Problem:** Slow predictions

**Solutions:**
1. Use `preloadModel()` to load models at app start
2. Avoid loading models on every prediction
3. Use `unloadModel()` to free memory when switching poses
4. Consider model optimization (quantization)

### TypeScript Errors

**Problem:** Type errors when using the module

**Solutions:**
1. Ensure module is built: `npm run build`
2. Check `build/index.d.ts` exists
3. Restart TypeScript server in your IDE
4. Update `tsconfig.json` to include module types

## Platform-Specific Notes

### Android

- **Minimum SDK:** 21 (Android 5.0)
- **TensorFlow Lite:** 2.13.0
- **Assets location:** `android/app/src/main/assets/`

### iOS

- **Minimum version:** iOS 13.0
- **TensorFlow Lite:** 2.13.0 (Swift)
- **Assets location:** Xcode project bundle

### Model Loading

- **Android:** Models loaded from assets using `AssetManager`
- **iOS:** Models loaded from main bundle using `Bundle.main`

## Best Practices

1. **Preload models early:** Load models during app initialization
2. **Handle errors gracefully:** Always wrap predictions in try-catch
3. **Manage memory:** Unload unused models
4. **Cache predictions:** Avoid redundant predictions for same keypoints
5. **Use TypeScript:** Leverage type safety for fewer runtime errors
6. **Test thoroughly:** Compare outputs with Flutter implementation

## Support

For issues or questions:
- Check the [README.md](./README.md) for API documentation
- Review the example components in `example/`
- Compare with Flutter implementation in `lib/bndbox.dart`
- Open an issue on GitHub

## Next Steps

1. ✅ Install and configure the module
2. ✅ Migrate Flutter components to React
3. ✅ Test with sample keypoints
4. ✅ Integrate with camera/PoseNet
5. ✅ Deploy and test on devices
6. ✅ Monitor performance and accuracy
