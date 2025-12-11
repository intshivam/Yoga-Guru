# Expo Yoga Classifier

A native Expo module for yoga pose classification using TensorFlow Lite models. This module provides a JavaScript interface to run TensorFlow Lite models for pose accuracy prediction based on keypoint coordinates.

## Features

- ✅ Load and run TensorFlow Lite models for yoga pose classification
- ✅ Support for multiple models (one per asana/pose)
- ✅ Automatic asset bundling via Expo config plugin
- ✅ Cross-platform support (Android & iOS)
- ✅ Model preloading for better performance
- ✅ Memory-efficient model management

## Installation

### Prerequisites

- Expo SDK 48 or higher
- React Native 0.71 or higher
- Node.js 16 or higher

### Install the module

```bash
# If using in a monorepo or local development
cd expo-yoga-classifier
npm install

# Build the TypeScript code
npm run build
npm run build:plugin
```

### Add to your Expo app

1. Install the module in your Expo app:

```bash
npm install file:../expo-yoga-classifier
# Or if published to npm:
# npm install expo-yoga-classifier
```

2. Add the config plugin to your `app.json` or `app.config.js`:

```json
{
  "expo": {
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

3. Run `expo prebuild` to generate native projects with the bundled assets:

```bash
expo prebuild --clean
```

## Usage

### Basic Example

```typescript
import { predictData } from 'expo-yoga-classifier';

// Array of keypoint coordinates (x, y pairs)
const keypoints = [
  0.5, 0.3,  // Keypoint 1: x=0.5, y=0.3
  0.6, 0.4,  // Keypoint 2: x=0.6, y=0.4
  // ... more keypoints
];

// Get accuracy prediction
const accuracy = await predictData('yoga_classifier', keypoints);
console.log(`Pose accuracy: ${(accuracy * 100).toFixed(1)}%`);

if (accuracy > 0.5) {
  console.log('Good pose!');
} else {
  console.log('Adjust your pose');
}
```

### Preloading Models

For better performance, preload models at app startup:

```typescript
import { preloadModel, predictData } from 'expo-yoga-classifier';

// Preload model at app startup
useEffect(() => {
  preloadModel('yoga_classifier').then(() => {
    console.log('Model loaded and ready');
  });
}, []);

// Later, predictions will be faster
const accuracy = await predictData('yoga_classifier', keypoints);
```

### Managing Multiple Models

```typescript
import { preloadModel, predictData, unloadModel } from 'expo-yoga-classifier';

// Load different models for different poses
await preloadModel('warrior_pose');
await preloadModel('tree_pose');
await preloadModel('downward_dog');

// Use the appropriate model based on selected pose
const accuracy = await predictData(selectedPose, keypoints);

// Unload models when no longer needed to free memory
await unloadModel('warrior_pose');
```

### React Native Component Example

```typescript
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { predictData, preloadModel } from 'expo-yoga-classifier';

function PoseClassifier({ keypoints, modelName }) {
  const [accuracy, setAccuracy] = useState(0);
  const [label, setLabel] = useState('Wrong Pose');

  useEffect(() => {
    preloadModel(modelName);
  }, [modelName]);

  useEffect(() => {
    if (keypoints && keypoints.length > 0) {
      predictData(modelName, keypoints)
        .then(result => {
          setAccuracy(result);
          setLabel(
            result < 0.5 
              ? 'Wrong Pose' 
              : `${(result * 100).toFixed(0)}%`
          );
        })
        .catch(err => console.error('Prediction error:', err));
    }
  }, [keypoints, modelName]);

  return (
    <View>
      <Text style={{ fontSize: 24 }}>{label}</Text>
      <Text>Accuracy: {(accuracy * 100).toFixed(1)}%</Text>
    </View>
  );
}
```

## API Reference

### `predictData(modelName: string, keypoints: number[]): Promise<number>`

Runs pose classification inference using the specified model.

**Parameters:**
- `modelName` (string): Name of the model file without the `.tflite` extension (e.g., `"yoga_classifier"` for `yoga_classifier.tflite`)
- `keypoints` (number[]): Array of normalized keypoint coordinates. The array should contain x,y pairs for each keypoint.

**Returns:** 
- Promise that resolves to a number between 0 and 1 representing the pose accuracy.

**Example:**
```typescript
const accuracy = await predictData('yoga_classifier', [0.5, 0.3, 0.6, 0.4, ...]);
```

### `preloadModel(modelName: string): Promise<void>`

Loads a TensorFlow Lite model into memory for faster subsequent predictions.

**Parameters:**
- `modelName` (string): Name of the model file without the `.tflite` extension

**Returns:** 
- Promise that resolves when the model is loaded

**Example:**
```typescript
await preloadModel('warrior_pose');
```

### `unloadModel(modelName: string): Promise<void>`

Unloads a model from memory to free resources.

**Parameters:**
- `modelName` (string): Name of the model to unload

**Returns:** 
- Promise that resolves when the model is unloaded

**Example:**
```typescript
await unloadModel('warrior_pose');
```

## Adding New Models

To add additional `.tflite` model files:

1. **Place model files** in your models directory (default: `assets/models/`):
   ```
   assets/
     models/
       yoga_classifier.tflite
       warrior_pose.tflite      ← New model
       tree_pose.tflite         ← New model
   ```

2. **Run prebuild** to bundle the new models:
   ```bash
   expo prebuild --clean
   ```

3. **Use the new model** in your code:
   ```typescript
   const accuracy = await predictData('warrior_pose', keypoints);
   ```

### Custom Models Path

If your models are in a different directory, specify the path in the config plugin:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-yoga-classifier",
        {
          "modelsPath": "custom/path/to/models"
        }
      ]
    ]
  }
}
```

## Model Requirements

Your TensorFlow Lite models should:

1. **Input format**: Accept a 2D tensor of shape `[1, n]` where `n` is the number of keypoint coordinates
2. **Output format**: Return a 2D tensor of shape `[1, 1]` containing a single float value between 0 and 1
3. **File format**: Be saved as `.tflite` files
4. **Size**: Keep models small (< 10MB recommended) for optimal bundle size

### Converting Models

If you have a TensorFlow/Keras model, convert it to TensorFlow Lite:

```python
import tensorflow as tf

# Load your model
model = tf.keras.models.load_model('model.h5')

# Convert to TensorFlow Lite
converter = tf.lite.TFLiteConverter.from_keras_model(model)
converter.optimizations = [tf.lite.Optimize.DEFAULT]
tflite_model = converter.convert()

# Save the model
with open('yoga_classifier.tflite', 'wb') as f:
    f.write(tflite_model)
```

## Platform Support

### Android

- **Minimum SDK**: 21 (Android 5.0)
- **Target SDK**: 33 (Android 13)
- **TensorFlow Lite version**: 2.13.0

✅ Fully supported

### iOS

- **Minimum version**: iOS 13.0
- **TensorFlow Lite version**: 2.13.0
- **Swift version**: 5.4

✅ Fully supported

## Build Instructions

### Development Build

```bash
# Generate native projects
expo prebuild

# Build for Android
eas build --platform android --profile development

# Build for iOS
eas build --platform ios --profile development
```

### Production Build

```bash
# Build for Android
eas build --platform android --profile production

# Build for iOS
eas build --platform ios --profile production
```

### Local Development

For local development without EAS:

```bash
# Android
expo prebuild
cd android
./gradlew assembleDebug

# iOS
expo prebuild
cd ios
pod install
xcodebuild -workspace YourApp.xcworkspace -scheme YourApp
```

## Testing

### Unit Testing

Create a test screen to validate the classifier:

```typescript
import { predictData } from 'expo-yoga-classifier';

// Test with known keypoints
const testKeypoints = [
  // Add your test keypoint coordinates here
];

async function runTest() {
  try {
    const result = await predictData('yoga_classifier', testKeypoints);
    console.log('Test passed! Accuracy:', result);
    return result > 0 && result <= 1; // Validate range
  } catch (error) {
    console.error('Test failed:', error);
    return false;
  }
}
```

### Integration Testing

Compare outputs with the original Flutter implementation to ensure parity.

## Troubleshooting

### Model Not Found Error

**Error:** `Model file not found: yoga_classifier.tflite`

**Solution:**
1. Ensure the model file exists in your `assets/models/` directory
2. Run `expo prebuild --clean` to rebundle assets
3. Check the config plugin configuration in `app.json`

### Prediction Errors

**Error:** `Failed to predict data`

**Solution:**
1. Verify keypoints array length matches model input size
2. Check that keypoints are normalized (typically 0-1 range)
3. Ensure model is in the correct format (.tflite)

### Build Errors

**Android:**
- Ensure `compileSdkVersion` is 33 or higher
- Check that TensorFlow Lite dependency is correctly added in `build.gradle`

**iOS:**
- Run `pod install` in the iOS directory
- Ensure Xcode version is 14.0 or higher
- Check that TensorFlow Lite Swift dependency is available

## Migration from Flutter

If migrating from the Flutter implementation:

### Old (Flutter)
```dart
final double result = await platform.invokeMethod('predictData', {
  "model": customModel,
  "arg": poses,
});
```

### New (Expo/React Native)
```typescript
const result = await predictData(customModel, poses);
```

### Key Differences

1. **No method channel**: Direct JavaScript function calls instead of platform channels
2. **Promise-based**: Uses async/await instead of Flutter's Future
3. **Model preloading**: Optional preloading API for better performance
4. **Type safety**: Full TypeScript support with type definitions

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: https://github.com/yourusername/yoga-guru/issues
- Documentation: https://github.com/yourusername/yoga-guru/tree/main/expo-yoga-classifier

## Changelog

### 1.0.0 (Initial Release)
- Android and iOS support
- TensorFlow Lite integration
- Model preloading and management
- Expo config plugin for asset bundling
- Full TypeScript support
