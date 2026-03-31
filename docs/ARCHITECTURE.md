# Yoga Guru Expo - Architecture Documentation

## Overview

The Yoga Guru Expo application is a React Native/Expo implementation of real-time pose estimation using PoseNet and TensorFlow Lite. The app guides users through yoga poses and provides real-time feedback on pose accuracy.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     React Navigation                     │
│  (Stack Navigator: PosesScreen → InferenceScreen)        │
└──────────────────────┬──────────────────────────────────┘
                       │
       ┌───────────────┴───────────────┐
       │                               │
   ┌───▼────────┐           ┌─────────▼─────────┐
   │PosesScreen │           │ InferenceScreen   │
   └──────────┬─┘           └────────┬──────────┘
              │                      │
         AsanaCard                   ├─ Camera
        (Selection)                  ├─ BndBox
                                     └─ Progress UI
```

## Component Hierarchy

### 1. App Component
**File**: `src/App.tsx`

Root navigation component that sets up the stack navigator for the entire app.

**Responsibilities**:
- Configure React Navigation
- Manage app-level state/theme
- Set up navigation structure

**Props**: None

### 2. PosesScreen
**File**: `src/screens/PosesScreen.tsx`

Displays available yoga poses for user selection.

**Responsibilities**:
- Display list of asanas
- Handle asana selection
- Navigate to InferenceScreen with selected model

**Props**:
```typescript
interface PosesScreenProps {
  route: any;           // React Navigation route
  navigation: any;      // React Navigation navigation
}
```

**Screen Parameters**:
```typescript
{
  title: string;        // Screen title
  model: string;        // Path to PoseNet model
  asanas: AsanaCard[];  // List of available asanas
  color: string;        // Theme color
}
```

### 3. InferenceScreen
**File**: `src/screens/InferenceScreen.tsx`

Main screen for real-time pose estimation and feedback.

**Responsibilities**:
- Manage camera and overlay state
- Coordinate data flow between Camera and BndBox
- Display real-time pose accuracy

**Props**:
```typescript
interface InferenceScreenProps {
  route: any;
  navigation: any;
}
```

**Route Parameters**:
```typescript
{
  title: string;        // Pose name
  model: string;        // PoseNet model path
  customModel: string;  // Custom classifier model name
}
```

**State**:
```typescript
recognitions: Pose[];     // Detected poses
imageHeight: number;      // Camera frame height
imageWidth: number;       // Camera frame width
```

### 4. Camera Component
**File**: `src/components/Camera.tsx`

Handles camera access and PoseNet inference.

**Responsibilities**:
- Request camera permissions
- Initialize camera view
- Capture frames from camera
- Run PoseNet inference
- Emit recognition results to parent

**Props**:
```typescript
interface CameraProps {
  onSetRecognitions: (recognitions: Pose[], height: number, width: number) => void;
  modelPath?: string;
}
```

**Key Functions**:
- `handleCameraReady()`: Initialize when camera is ready
- `handleCameraFrame(frame)`: Process each camera frame
- `calculateCameraLayout()`: Compute aspect ratio and scaling

**Data Flow**:
```
Camera Frame
    ↓
[isDetecting check]
    ↓
PoseNetService.runPoseNetOnFrame()
    ↓
Recognitions Array
    ↓
onSetRecognitions() callback
```

### 5. BndBox Component
**File**: `src/components/BndBox.tsx`

Renders keypoint overlays and pose accuracy feedback.

**Responsibilities**:
- Calculate keypoint screen coordinates
- Render keypoint labels
- Display pose accuracy percentage
- Animate progress counter
- Call native yoga classifier

**Props**:
```typescript
interface BndBoxProps {
  results: Pose[];      // Detected poses from PoseNet
  previewH: number;     // Camera preview height
  previewW: number;     // Camera preview width
  screenH: number;      // Screen height
  screenW: number;      // Screen width
  customModel: string;  // Model name for classifier
}
```

**Key Functions**:
- `calculateKeypointPosition(x, y)`: Map pose coordinates to screen
- `renderKeypoints()`: Render keypoint labels
- `getPrediction(poses)`: Call custom classifier
- `updateCounter(percentage)`: Animate progress bar

**Coordinate Transformation**:
```
Pose Coordinates (0-1 range)
    ↓
[Calculate scaling factors based on aspect ratio]
    ↓
[Account for front camera mirroring]
    ↓
Screen Coordinates (pixels)
```

## Service Layer

### 1. PoseNetService
**File**: `src/services/poseNetService.ts`

Singleton service for PoseNet TensorFlow Lite inference.

**Methods**:
```typescript
loadModel(modelPath?: string): Promise<boolean>
runPoseNetOnFrame(frameData, imageHeight, imageWidth, options?): Promise<Pose[]>
cleanup(): void
```

**Configuration Options**:
```typescript
{
  numResults?: number;    // Default: 1
  threshold?: number;     // Default: 0.2
  nmsRadius?: number;     // Default: 10
  rotation?: number;      // Default: -90
}
```

**Current State**: 
Placeholder implementation. Requires integration with:
- `react-native-tflite` via Expo plugins
- Custom native module wrapper
- ONNX.js for web compatibility

### 2. NativeModuleService
**File**: `src/services/nativeModuleService.ts`

Bridge to native platform code for yoga pose classifier.

**Methods**:
```typescript
predictData(model: string, poses: number[]): Promise<number>
getIsAvailable(): boolean
```

**Platform Channels**:
- Android: `OndeviceML` NativeModule
- iOS: `OnDeviceMLModule` class

**Input**: Array of keypoint coordinates `[x1, y1, x2, y2, ..., x17, y17]`

**Output**: Float between 0.0 and 1.0 (confidence score)

## Type System

### Core Types (src/types/index.ts)

```typescript
interface Keypoint {
  part: string;           // Body part name (e.g., "nose", "left_elbow")
  position: {
    x: number;           // Normalized x coordinate (0-1)
    y: number;           // Normalized y coordinate (0-1)
  };
  score: number;         // Confidence score
}

interface Pose {
  score: number;         // Overall pose confidence
  keypoints: Keypoint[]; // Array of 17 keypoints
}

interface PoseNetResult {
  recognitions: Pose[];  // Array of detected poses
  imageHeight: number;   // Camera frame height
  imageWidth: number;    // Camera frame width
}

interface CameraState {
  isDetecting: boolean;
  recognitions: Pose[];
  imageHeight: number;
  imageWidth: number;
  label: string;
  percent: number;
  counter: number;
}
```

## Data Flow Diagrams

### Inference Pipeline

```
Camera Frame (720p/1080p)
    ↓
Camera Component
    ├─ Check isDetecting flag
    ├─ Set isDetecting = true
    ├─ Call PoseNetService.runPoseNetOnFrame()
    │   ├─ Load model (if not loaded)
    │   ├─ Prepare input tensor
    │   ├─ Run TFLite inference
    │   └─ Parse output keypoints
    ├─ Call onSetRecognitions callback
    ├─ Set isDetecting = false
    └─ Next frame ready
    ↓
InferenceScreen
    ├─ Update recognition state
    └─ Trigger BndBox re-render
    ↓
BndBox Component
    ├─ Calculate keypoint positions
    ├─ Render labels
    ├─ Collect keypoint coordinates
    └─ Call NativeModuleService.predictData()
    ↓
Native Module
    ├─ Load yoga classifier model
    ├─ Run inference
    └─ Return confidence score
    ↓
BndBox
    ├─ Update label text
    ├─ Update progress bar
    └─ Animate counter
```

### Navigation Flow

```
App Start
    ↓
PosesScreen
    ├─ User sees list of poses
    └─ User taps a pose
    ↓
InferenceScreen (with navigation.navigate)
    ├─ Camera starts
    ├─ Models load
    ├─ Real-time inference runs
    └─ User sees feedback
```

## Performance Considerations

### Frame Processing
- Only process frame if previous inference completed
- Throttle to ~30 FPS (skip ~2 frames per inference)
- Target inference latency: < 100ms

### Memory Management
- Reuse tensors where possible
- Dispose of unused resources
- Clean up on component unmount

### Rendering Optimization
- Use `useCallback` for all callbacks
- Memoize expensive calculations
- Use React Native Reanimated for smooth animations

## State Management

The app uses a combination of:

1. **Local Component State** (`useState`)
   - InferenceScreen: recognitions, imageHeight, imageWidth
   - BndBox: label, percent, counter
   - Camera: isDetecting, cameraReady

2. **Navigation Params** (route.params)
   - Model paths
   - Asana names
   - Configuration options

3. **Singleton Services** (PoseNetService, NativeModuleService)
   - Model instances
   - Cached interpreters
   - Platform bridges

## Error Handling

### Camera Permission Errors
- Handled by `useCameraPermissions` hook
- Prompts user to enable camera
- Gracefully degrades without camera

### Model Loading Errors
- Logged to console
- Graceful fallback with warning
- User sees "Camera initializing..." state

### Inference Errors
- Caught and logged
- Continue to next frame
- Don't crash application

### Native Module Errors
- Caught in try/catch
- Log error details
- Return mock prediction if unavailable

## Coordinate System Transformation

### Problem
Camera frames are rotated relative to screen orientation, and front camera mirrors the image.

### Solution

1. **Frame Coordinates**: 0.0 to 1.0 (normalized)

2. **Aspect Ratio Adjustment**:
   ```typescript
   if (screenH / screenW > previewH / previewW) {
     // Screen is taller than preview
     scaleW = (screenH / previewH) * previewW;
     scaleH = screenH;
     const difW = (scaleW - screenW) / scaleW;
     screenX = (x - difW / 2) * scaleW;
     screenY = y * scaleH;
   } else {
     // Screen is wider than preview
     scaleH = (screenW / previewW) * previewH;
     scaleW = screenW;
     const difH = (scaleH - screenH) / scaleH;
     screenX = x * scaleW;
     screenY = (y - difH / 2) * scaleH;
   }
   ```

3. **Front Camera Mirror**:
   ```typescript
   if (screenX > centerX) {
     screenX = centerX - (screenX - centerX);
   } else {
     screenX = centerX + (centerX - screenX);
   }
   ```

## Dependencies

### Core
- `react-native`: ^0.73.0
- `react`: ^18.2.0

### Navigation
- `@react-navigation/native`: ^6.1.0
- `@react-navigation/stack`: ^6.3.0
- `react-native-screens`: ^3.26.0
- `react-native-gesture-handler`: ^2.14.0

### Camera
- `expo-camera`: ^13.0.0

### Animation
- `react-native-reanimated`: ^3.3.0

### Utilities
- `typescript`: ^5.3.0

## Configuration Files

### app.json
Expo application configuration including:
- App metadata
- Camera plugin configuration
- Permission prompts
- Build settings

### tsconfig.json
TypeScript compiler options including:
- Target: ES2020
- JSX: react-native
- Strict mode enabled
- Path aliases

### babel.config.js
Babel preset configuration:
- `babel-preset-expo`
- `react-native-reanimated/plugin`

## Migration Notes from Flutter

Key architectural differences:

| Flutter | React Native |
|---------|--------------|
| `StatefulWidget` | Functional component + hooks |
| `setState()` | `useState()` |
| `StreamBuilder` | Callback props |
| Platform channel | Native module |
| `MainAxisAlignment` | Flexbox layout |
| `GestureDetector` | `TouchableOpacity` |
| Dart async/await | JS async/await |

## Future Enhancements

1. **State Management**
   - Add Redux or Zustand for complex state
   - Implement persistence layer

2. **Performance**
   - Add frame-level profiling
   - Implement SIMD optimizations

3. **Features**
   - Multi-pose detection
   - Skeleton visualization
   - Pose history/recording
   - Cloud sync

4. **Testing**
   - Unit tests for services
   - Component snapshot tests
   - E2E tests with Detox
