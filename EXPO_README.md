# Yoga Guru - React Native/Expo Implementation

This is the React Native/Expo port of the PoseNet camera functionality from the Flutter implementation.

## Project Structure

```
src/
├── components/
│   ├── Camera.tsx          # Camera component handling frame capture and PoseNet inference
│   └── BndBox.tsx          # Keypoint overlay and pose feedback component
├── screens/
│   ├── PosesScreen.tsx     # Pose selection screen
│   └── InferenceScreen.tsx # Main inference screen with camera and overlay
├── services/
│   └── poseNetService.ts   # TensorFlow Lite PoseNet service
├── types/
│   └── index.ts            # TypeScript type definitions
└── App.tsx                 # Root navigation component
```

## Key Features

### 1. Camera Integration (`Camera.tsx`)
- Uses `expo-camera` for cross-platform camera access
- Front camera setup for pose estimation
- Real-time frame processing with PoseNet
- Throttled inference loop to maintain performance
- Frame dimension tracking for proper coordinate scaling

### 2. PoseNet Inference (`poseNetService.ts`)
- Loads TensorFlow Lite model (`posenet_mv1_075_float_from_checkpoints.tflite`)
- Processes camera frames for pose detection
- Returns keypoint positions with confidence scores
- Configurable inference parameters (threshold, NMS radius, etc.)

**Note**: The current implementation includes placeholder functionality. To fully enable TFLite inference:
- Install `react-native-tflite` via Expo config plugins
- OR implement a custom native module for the inference pipeline
- OR use ONNX.js runtime for web-compatible inference

### 3. Keypoint Rendering (`BndBox.tsx`)
- Renders detected keypoint labels on the screen
- Properly scales keypoint coordinates to screen dimensions
- Mirrors coordinates to account for front camera flip
- Animated progress indicator for pose accuracy feedback
- Real-time percentage display

**Key coordinate calculation logic** (from `lib/bndbox.dart`):
```typescript
// Maps pose coordinates from camera frame to screen coordinates
// Accounts for aspect ratio differences and front camera mirroring
if (screenH / screenW > previewH / previewW) {
  scaleW = (screenH / previewH) * previewW;
  scaleH = screenH;
  const difW = (scaleW - screenW) / scaleW;
  screenX = (x - difW / 2) * scaleW;
  screenY = y * scaleH;
} else {
  scaleH = (screenW / previewW) * previewH;
  scaleW = screenW;
  const difH = (scaleH - screenH) / scaleH;
  screenX = x * scaleW;
  screenY = (y - difH / 2) * scaleH;
}

// Mirror fix for front camera
if (screenX > 320) {
  screenX = 320 - (screenX - 320);
} else {
  screenX = 320 + (320 - screenX);
}
```

### 4. Navigation Flow
- **PosesScreen**: Displays available yoga asanas
- **InferenceScreen**: Launches camera with real-time pose estimation

## Setup Instructions

### Prerequisites
- Node.js 16+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)

### Installation

```bash
# Install dependencies
npm install

# Install Expo CLI globally (if not already installed)
npm install -g expo-cli
```

### Running the App

```bash
# Start Expo development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

## Performance Optimization

The implementation includes several performance optimizations:

1. **Frame Throttling**: Only process frames when the previous inference has completed
2. **Reanimated Worklets**: Use React Native Reanimated for smooth animations
3. **Memoized Callbacks**: Prevent unnecessary re-renders
4. **Proper Cleanup**: Resources are properly disposed to prevent memory leaks

### Performance Targets
- Camera frame processing: 30 FPS equivalent
- Inference latency: <100ms on representative Android devices
- Keypoint overlay rendering: Smooth 60 FPS

## TensorFlow Lite Integration

### Current Status
The `poseNetService.ts` currently has placeholder implementation. To enable actual TFLite inference:

### Option 1: Using react-native-tflite (Recommended)
```bash
expo install react-native-tflite
```

Then update `app.json`:
```json
{
  "plugins": [
    ["react-native-tflite", {
      "models": ["assets/models/posenet_mv1_075_float_from_checkpoints.tflite"]
    }]
  ]
}
```

### Option 2: Custom Native Module
Create native module wrapper that:
1. Takes raw camera frame data
2. Runs TFLite model
3. Returns parsed keypoints

### Option 3: ONNX.js (Web-compatible)
For better web support:
```bash
npm install onnxruntime-web
```

## Camera Permissions

The app requests camera permissions via Expo's built-in permission system. The `expo-camera` plugin in `app.json` configures permission prompts:

```json
{
  "plugins": [
    [
      "expo-camera",
      {
        "cameraPermission": "Allow Yoga Guru to access your camera to perform pose estimation."
      }
    ]
  ]
}
```

## Custom Model Integration

The system supports custom yoga pose classifier models via platform channel:

```typescript
// In BndBox component
const result = await platform.invokeMethod('predictData', {
  model: customModel,
  arg: poses, // Array of keypoint coordinates
});
```

This calls native code that runs the custom yoga classifier model and returns accuracy percentage.

## Known Limitations

1. **TFLite Inference**: Currently uses placeholder implementation
2. **Native Module**: Custom yoga classifier requires native iOS/Android implementation
3. **Performance**: Actual performance depends on device capabilities and TFLite implementation

## Future Enhancements

- [ ] Implement actual TFLite inference
- [ ] Add native module for yoga classifier
- [ ] Performance profiling and optimization
- [ ] Multi-pose detection
- [ ] Skeleton visualization with connected keypoints
- [ ] Recording and playback of pose sequences
- [ ] Cloud-based inference for better performance

## Porting Notes from Flutter

Key changes from Flutter (`lib/`) to React Native (`src/`):

1. **Camera.dart → Camera.tsx**
   - `CameraController` → `expo-camera` `CameraView`
   - `startImageStream` → `onFrame` callback
   - Async/await pattern maintained

2. **BndBox.dart → BndBox.tsx**
   - State management using hooks (`useState`)
   - `LinearPercentIndicator` → custom `Animated.View`
   - All coordinate calculations preserved exactly

3. **inference.dart → InferenceScreen.tsx**
   - `_setRecognitions` → `handleSetRecognitions` callback
   - State lifting to screen component
   - Props drilling for child components

## Debugging

Enable debug logging:
```typescript
// In services/poseNetService.ts
console.log('PoseNet model loaded');
console.log('Detection took Xms');

// In components/BndBox.tsx
console.error('Prediction failed:', error);
```

## License

Same as the original Flutter project.
