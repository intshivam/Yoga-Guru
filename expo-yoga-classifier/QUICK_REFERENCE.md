# Quick Reference Card

## Installation

```bash
npm install expo-yoga-classifier
```

## Configuration

**app.json:**
```json
{
  "expo": {
    "plugins": [
      ["expo-yoga-classifier", { "modelsPath": "assets/models" }]
    ]
  }
}
```

## Prebuild

```bash
expo prebuild --clean
```

## Basic Usage

```typescript
import { predictData, preloadModel } from 'expo-yoga-classifier';

// Preload model
await preloadModel('yoga_classifier');

// Get prediction
const keypoints = [0.5, 0.3, 0.6, 0.4, ...]; // x, y pairs
const accuracy = await predictData('yoga_classifier', keypoints);

console.log(`Accuracy: ${(accuracy * 100).toFixed(1)}%`);
```

## API Quick Reference

| Function | Parameters | Returns | Description |
|----------|------------|---------|-------------|
| `predictData` | `modelName: string`<br>`keypoints: number[]` | `Promise<number>` | Run inference |
| `preloadModel` | `modelName: string` | `Promise<void>` | Load model into memory |
| `unloadModel` | `modelName: string` | `Promise<void>` | Free model from memory |

## React Component Example

```typescript
import React, { useEffect, useState } from 'react';
import { predictData, preloadModel } from 'expo-yoga-classifier';

function YogaPoseDetector({ keypoints }) {
  const [accuracy, setAccuracy] = useState(0);
  
  useEffect(() => {
    preloadModel('yoga_classifier');
  }, []);
  
  useEffect(() => {
    if (keypoints.length > 0) {
      predictData('yoga_classifier', keypoints)
        .then(setAccuracy)
        .catch(console.error);
    }
  }, [keypoints]);
  
  return (
    <Text>
      {accuracy < 0.5 
        ? 'Wrong Pose' 
        : `${(accuracy * 100).toFixed(0)}%`}
    </Text>
  );
}
```

## Custom Hook

```typescript
import { useYogaClassifier } from 'expo-yoga-classifier';

function MyComponent() {
  const { isLoaded, predict, formatLabel } = useYogaClassifier('yoga_classifier');
  
  const handlePose = async (keypoints) => {
    const accuracy = await predict(keypoints);
    const label = formatLabel(accuracy);
    console.log(label); // "Wrong Pose" or "85%"
  };
}
```

## Helper Class

```typescript
import { yogaClassifier } from 'expo-yoga-classifier';

// Initialize
await yogaClassifier.initialize('yoga_classifier');

// Predict
const accuracy = await yogaClassifier.getPrediction('yoga_classifier', keypoints);

// Format label
const label = yogaClassifier.formatAccuracyLabel(accuracy);

// Check correctness
const isCorrect = yogaClassifier.isPoseCorrect(accuracy, 0.5);
```

## Adding Models

1. Place `.tflite` in `assets/models/`
2. Run `expo prebuild --clean`
3. Use: `predictData('new_model', keypoints)`

## Common Issues

### Model Not Found
```bash
expo prebuild --clean
```

### Build Errors (Android)
```bash
cd android && ./gradlew clean && cd ..
expo prebuild --clean
```

### Build Errors (iOS)
```bash
cd ios && rm -rf Pods Podfile.lock && pod install && cd ..
expo prebuild --clean
```

## Performance Tips

- ✅ Preload models at app startup
- ✅ Cache predictions
- ✅ Unload unused models
- ✅ Use quantized models

## File Structure

```
assets/
  models/
    yoga_classifier.tflite
    warrior_pose.tflite
    tree_pose.tflite
```

## Platform Support

- ✅ Android (API 21+)
- ✅ iOS (13.0+)

## Links

- 📖 [Full Documentation](./README.md)
- 🔄 [Migration Guide](./INTEGRATION.md)
- 🔨 [Build Instructions](./BUILD.md)
- 📦 [Examples](./example/)

## Support

- GitHub Issues: https://github.com/yourusername/yoga-guru/issues
- Documentation: https://github.com/yourusername/yoga-guru/tree/main/expo-yoga-classifier
