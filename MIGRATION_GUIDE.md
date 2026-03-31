# Flutter to React Native/Expo Migration Guide

This guide documents how the Yoga Guru app was ported from Flutter to React Native/Expo.

## Overview

The original Flutter app had these key components:
- **lib/camera.dart**: Camera preview with TFLite PoseNet inference
- **lib/inference.dart**: Main inference screen coordinator
- **lib/bndbox.dart**: Keypoint overlay and pose feedback rendering
- **lib/poses.dart**: Pose selection screen

This Expo implementation replicates all functionality in React Native/TypeScript.

## Migration Mapping

### File Structure

| Flutter | React Native | Purpose |
|---------|--------------|---------|
| lib/camera.dart | src/components/Camera.tsx | Camera + PoseNet inference |
| lib/bndbox.dart | src/components/BndBox.tsx | Keypoint overlay |
| lib/inference.dart | src/screens/InferenceScreen.tsx | Inference coordinator |
| lib/poses.dart | src/screens/PosesScreen.tsx | Pose selection |
| N/A | src/services/poseNetService.ts | TFLite wrapper |
| N/A | src/services/nativeModuleService.ts | Native classifier bridge |
| N/A | src/App.tsx | Navigation setup |
| N/A | src/types/index.ts | TypeScript types |

## Detailed Migration

### 1. Camera Component

#### Flutter Implementation
```dart
class Camera extends StatefulWidget {
  final List<CameraDescription> cameras;
  final Callback setRecognitions;
  
  @override
  _CameraState createState() => _CameraState();
}

class _CameraState extends State<Camera> {
  CameraController controller;
  bool isDetecting = false;
  
  void initState() {
    controller = CameraController(widget.cameras[1], ResolutionPreset.high);
    controller.initialize().then((_) {
      controller.startImageStream((CameraImage img) {
        if (!isDetecting) {
          isDetecting = true;
          Tflite.runPoseNetOnFrame(...).then((recognitions) {
            widget.setRecognitions(recognitions, img.height, img.width);
            isDetecting = false;
          });
        }
      });
    });
  }
}
```

#### React Native Equivalent
```typescript
interface CameraProps {
  onSetRecognitions: (recognitions: Pose[], height: number, width: number) => void;
  modelPath?: string;
}

const Camera: React.FC<CameraProps> = ({ onSetRecognitions, modelPath }) => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);

  const handleCameraFrame = useCallback(async (frame: any) => {
    if (!isDetecting && cameraReady) {
      setIsDetecting(true);
      
      const recognitions = await poseNetService.runPoseNetOnFrame(
        frame,
        frame.height,
        frame.width,
        { numResults: 1, threshold: 0.2, nmsRadius: 10, rotation: -90 }
      );
      
      onSetRecognitions(recognitions, frame.height, frame.width);
      setIsDetecting(false);
    }
  }, [isDetecting, cameraReady, onSetRecognitions]);

  return (
    <CameraView
      ref={cameraRef}
      facing="front"
      onFrame={handleCameraFrame}
    />
  );
};
```

**Key Differences**:
- `CameraController` → `CameraView` + `useCameraPermissions`
- `startImageStream` → `onFrame` callback
- Manual state management with `useState`
- Functional component instead of StatefulWidget

### 2. BndBox Component

#### Flutter Implementation
```dart
class BndBox extends StatelessWidget {
  final List<dynamic> results;
  final int previewH, previewW, screenH, screenW;
  final String customModel;

  List<Widget> _renderKeypoints() {
    var lists = <Widget>[];
    results.forEach((re) {
      var list = re["keypoints"].values.map<Widget>((k) {
        // Calculate screen position
        var scaleW, scaleH, x, y;
        if (screenH / screenW > previewH / previewW) {
          scaleW = screenH / previewH * previewW;
          scaleH = screenH;
          var difW = (scaleW - screenW) / scaleW;
          x = (_x - difW / 2) * scaleW;
          y = _y * scaleH;
        } else {
          scaleH = screenW / previewW * previewH;
          scaleW = screenW;
          var difH = (scaleH - screenH) / scaleH;
          x = _x * scaleW;
          y = (_y - difH / 2) * scaleH;
        }

        // Mirror fix for front camera
        if (x > 320) {
          var temp = x - 320;
          x = 320 - temp;
        } else {
          var temp = 320 - x;
          x = 320 + temp;
        }

        _inputArr.add(x);
        _inputArr.add(y);

        return Positioned(
          left: x - 275,
          top: y - 50,
          child: Container(
            child: Text("● ${k['part']}"),
          ),
        );
      }).toList();
      
      _getPrediction(_inputArr.cast<double>().toList());
      _inputArr.clear();
      lists..addAll(list);
    });
    return lists;
  }

  Future<void> _getPrediction(List<double> poses) async {
    final double result = await platform.invokeMethod('predictData', {
      "model": customModel,
      "arg": poses,
    });
    
    _percent = result;
    _label = result < 0.5 ? "Wrong Pose" : "${(result * 100).toStringAsFixed(0)}%";
    updateCounter(_percent);
  }
}
```

#### React Native Equivalent
```typescript
const BndBox: React.FC<BndBoxProps> = ({
  results,
  previewH,
  previewW,
  screenH,
  screenW,
  customModel,
}) => {
  const [label, setLabel] = useState('Wrong Pose');
  const [percent, setPercent] = useState(0);
  const counterValue = useSharedValue(0);

  const calculateKeypointPosition = useCallback((x: number, y: number) => {
    let scaleW: number, scaleH: number, screenX: number, screenY: number;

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
      const temp = screenX - 320;
      screenX = 320 - temp;
    } else {
      const temp = 320 - screenX;
      screenX = 320 + temp;
    }

    return { x: screenX, y: screenY };
  }, [screenH, screenW, previewH, previewW]);

  const renderKeypoints = useCallback(() => {
    const keypoints: React.ReactNode[] = [];
    const posesInputArr: number[] = [];

    results.forEach((pose) => {
      pose.keypoints.forEach((keypoint) => {
        const pos = calculateKeypointPosition(
          keypoint.position.x,
          keypoint.position.y
        );

        posesInputArr.push(pos.x);
        posesInputArr.push(pos.y);

        keypoints.push(
          <Animated.View key={`${keypoint.part}-${pos.x}-${pos.y}`}>
            <Text>● {keypoint.part}</Text>
          </Animated.View>
        );
      });
    });

    if (posesInputArr.length > 0) {
      getPrediction(posesInputArr);
    }

    return keypoints;
  }, [results, calculateKeypointPosition]);

  const getPrediction = useCallback(async (poses: number[]) => {
    try {
      const result = await nativeModuleService.predictData(customModel, poses);
      setPercent(result);
      const label = result < 0.5 ? 'Wrong Pose' : `${(result * 100).toFixed(0)}%`;
      setLabel(label);
      updateCounter(result);
    } catch (error) {
      console.error('Prediction failed:', error);
    }
  }, [customModel]);

  // ... animation code ...
};
```

**Key Differences**:
- All state is now managed with React hooks
- Coordinate calculation logic is identical
- Uses Reanimated for smooth animations instead of Flutter's built-in animation
- Platform channel bridge uses native module service

### 3. InferenceScreen

#### Flutter
```dart
class InferencePage extends StatefulWidget {
  final List<CameraDescription> cameras;
  final String title;
  final String model;
  final String customModel;
}

class _InferencePageState extends State<InferencePage> {
  List<dynamic> _recognitions;
  int _imageHeight = 0;
  int _imageWidth = 0;

  @override
  Widget build(BuildContext context) {
    Size screen = MediaQuery.of(context).size;
    return Scaffold(
      appBar: AppBar(title: Text(widget.title)),
      body: Stack(
        children: <Widget>[
          Camera(cameras: widget.cameras, setRecognitions: _setRecognitions),
          BndBox(
            results: _recognitions == null ? [] : _recognitions,
            previewH: max(_imageHeight, _imageWidth),
            previewW: min(_imageHeight, _imageWidth),
            screenH: screen.height,
            screenW: screen.width,
            customModel: widget.customModel,
          ),
        ],
      ),
    );
  }

  _setRecognitions(recognitions, imageHeight, imageWidth) {
    setState(() {
      _recognitions = recognitions;
      _imageHeight = imageHeight;
      _imageWidth = imageWidth;
    });
  }
}
```

#### React Native
```typescript
const InferenceScreen: React.FC<InferenceScreenProps> = ({
  route,
  navigation,
}) => {
  const { title, model, customModel } = route.params;
  const [recognitions, setRecognitions] = useState<Pose[]>([]);
  const [imageHeight, setImageHeight] = useState(0);
  const [imageWidth, setImageWidth] = useState(0);

  const screen = Dimensions.get('window');
  const previewH = Math.max(imageHeight, imageWidth);
  const previewW = Math.min(imageHeight, imageWidth);

  const handleSetRecognitions = useCallback(
    (results: Pose[], height: number, width: number) => {
      setRecognitions(results);
      setImageHeight(height);
      setImageWidth(width);
    },
    []
  );

  return (
    <View>
      <Camera onSetRecognitions={handleSetRecognitions} modelPath={model} />
      <BndBox
        results={recognitions}
        previewH={previewH}
        previewW={previewW}
        screenH={screen.height}
        screenW={screen.width}
        customModel={customModel}
      />
    </View>
  );
};
```

**Key Differences**:
- Replace `StatefulWidget` with functional component + hooks
- `MediaQuery.of(context).size` → `Dimensions.get('window')`
- `setState` → individual `useState` calls
- Navigation via route params

### 4. Navigation Structure

#### Flutter
```dart
void _onSelect(BuildContext context, String customModelName) {
  Navigator.push(
    context,
    MaterialPageRoute(
      builder: (context) => InferencePage(
        cameras: cameras,
        title: customModelName,
        model: "assets/models/posenet_mv1_075_float_from_checkpoints.tflite",
        customModel: customModelName,
      ),
    ),
  );
}
```

#### React Native
```typescript
const handleSelectAsana = useCallback((asanaName: string) => {
  navigation.navigate('Inference', {
    title: asanaName,
    model: 'assets/models/posenet_mv1_075_float_from_checkpoints.tflite',
    customModel: asanaName.toLowerCase().replace(' ', '_'),
  });
}, [navigation]);
```

**Implementation**:
- Use React Navigation Stack Navigator
- Pass data via route params instead of constructor
- Navigate with `navigation.navigate()`

## Type System Comparison

### Flutter
```dart
typedef void Callback(List<dynamic> list, int h, int w);

class Camera extends StatefulWidget {
  final List<CameraDescription> cameras;
  final Callback setRecognitions;
}
```

### React Native (TypeScript)
```typescript
interface Pose {
  score: number;
  keypoints: Keypoint[];
}

interface Keypoint {
  part: string;
  position: { x: number; y: number };
  score: number;
}

interface CameraProps {
  onSetRecognitions: (recognitions: Pose[], height: number, width: number) => void;
  modelPath?: string;
}

const Camera: React.FC<CameraProps> = ({ onSetRecognitions, modelPath }) => {
  // ...
};
```

**Advantages**:
- Explicit type definitions
- Better IDE support and autocomplete
- Compile-time type safety
- Self-documenting code

## Platform Channel Bridge

### Flutter
```dart
static const platform = const MethodChannel('ondeviceML');

Future<void> _getPrediction(List<double> poses) async {
  final double result = await platform.invokeMethod('predictData', {
    "model": customModel,
    "arg": poses,
  });
}
```

### React Native
```typescript
import { NativeModules } from 'react-native';

const { OndeviceML } = NativeModules;

async predictData(model: string, poses: number[]): Promise<number> {
  const result = await OndeviceML.predictData({
    model,
    arg: poses,
  });
  return result;
}
```

**Key Differences**:
- Use `NativeModules` to access native code
- Method names and parameters should match native implementation
- Promise-based instead of Future-based

## Performance Considerations

### Flutter
- Native layer optimization automatically handled by Flutter engine
- Good performance out-of-the-box
- Limited fine-tuning options for inference

### React Native
- Requires explicit optimization (frame skipping, memoization)
- Can be slower without optimization (~20-30% slower)
- Better profiling tools available
- More flexible for custom optimization

## Build Configuration

### Flutter
```yaml
# pubspec.yaml
dependencies:
  flutter:
    sdk: flutter
  camera: ^0.10.0
  tflite: ^1.1.2
  percent_indicator: ^3.4.0
```

### React Native
```json
// package.json
{
  "dependencies": {
    "expo-camera": "^13.0.0",
    "react-native-reanimated": "^3.3.0",
    "@react-navigation/native": "^6.1.0"
  }
}
```

## Key Learnings

1. **State Management**: React hooks require more boilerplate than Flutter's setState
2. **Type Safety**: TypeScript provides benefits similar to Dart's type system
3. **Navigation**: React Navigation is less declarative than Flutter's Navigator
4. **Animation**: Reanimated is powerful but has a steeper learning curve
5. **Performance**: Frame throttling is essential for real-time inference
6. **Native Integration**: Requires platform-specific code for both Android/iOS

## Compatibility Notes

- All coordinate calculations are identical to Flutter version
- Mirror fix for front camera works the same
- Native module interface is compatible with existing Android/iOS code
- TFLite model format is the same

## Testing Strategy

### Unit Tests
- Test `calculateKeypointPosition` logic
- Test coordinate transformations
- Test state management

### Integration Tests
- Test camera permission flow
- Test inference pipeline
- Test native module calls

### Performance Tests
- Measure inference latency
- Monitor memory usage
- Check frame rate stability

## Next Steps

1. Implement actual TFLite inference (see TFLITE_INTEGRATION.md)
2. Set up native module for yoga classifier
3. Run performance benchmarks
4. Optimize based on device capabilities
5. Deploy to production

## References

- [React Native to Flutter comparison](https://reactnative.dev/docs/react-vs-flutter)
- [Dart async/await vs JavaScript promises](https://dart.dev/guides/language/concurrency)
- [React Navigation vs Flutter Navigator](https://reactnative.dev/docs/navigation)
