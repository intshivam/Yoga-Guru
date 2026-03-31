# Native Module Setup for Yoga Classifier

This document describes how to set up the native module for running the custom yoga pose classifier model.

## Overview

The React Native/Expo app communicates with native platform code via a bridge module named `OndeviceML`. This module is responsible for:

1. Running the custom yoga classifier TFLite model
2. Receiving keypoint coordinates from the JS layer
3. Returning pose accuracy scores

## Architecture

```
React Native (JS)
    ↓
NativeModuleService.predictData()
    ↓
Native Module Bridge (OndeviceML)
    ↓
Android/iOS Native Code
    ↓
TFLite Yoga Classifier Model
    ↓
Confidence Score
```

## Implementation Steps

### 1. Android Implementation

#### Step 1.1: Create the Native Module Class

Create `android/app/src/main/java/com/yoga/guru/OnDeviceMLModule.java`:

```java
package com.yoga.guru;

import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.bridge.ReadableMap;

import org.tensorflow.lite.Interpreter;
import java.io.File;
import java.io.FileInputStream;
import java.nio.MappedByteBuffer;
import java.nio.channels.FileChannel;
import java.util.HashMap;

public class OnDeviceMLModule implements NativeModule {
    private static final String NAME = "OndeviceML";
    private ReactApplicationContext mReactContext;
    private HashMap<String, Interpreter> interpreters = new HashMap<>();

    OnDeviceMLModule(ReactApplicationContext context) {
        mReactContext = context;
    }

    @Override
    public String getName() {
        return NAME;
    }

    /**
     * Method: predictData
     * 
     * Runs the yoga pose classifier model on keypoint coordinates
     * 
     * @param options Object with:
     *   - model: String (model name, e.g., "downward_dog")
     *   - arg: Array<number> (flattened keypoint coordinates)
     * @param promise Promise to resolve with confidence score
     */
    @ReactMethod
    public void predictData(ReadableMap options, Promise promise) {
        try {
            String modelName = options.getString("model");
            ReadableArray keypointsArray = options.getArray("arg");

            // Convert RN array to float array
            float[] keypoints = new float[keypointsArray.size()];
            for (int i = 0; i < keypointsArray.size(); i++) {
                keypoints[i] = (float) keypointsArray.getDouble(i);
            }

            // Get or create interpreter for model
            Interpreter interpreter = getInterpreter(modelName);
            if (interpreter == null) {
                promise.reject("MODEL_NOT_FOUND", "Model not found: " + modelName);
                return;
            }

            // Prepare input/output buffers
            float[][] output = new float[1][1]; // Assuming model outputs single confidence score

            // Run inference
            interpreter.run(keypoints, output);

            // Extract confidence score
            float confidenceScore = output[0][0];
            
            promise.resolve(confidenceScore);
        } catch (Exception e) {
            promise.reject("INFERENCE_ERROR", e.getMessage());
        }
    }

    /**
     * Load TFLite model from assets
     */
    private Interpreter getInterpreter(String modelName) throws Exception {
        if (interpreters.containsKey(modelName)) {
            return interpreters.get(modelName);
        }

        // Construct model path (e.g., "models/downward_dog.tflite")
        String modelPath = "models/" + modelName + ".tflite";
        File file = new File(mReactContext.getFilesDir(), modelPath);

        if (!file.exists()) {
            // Try loading from assets
            return loadModelFromAssets(modelName);
        }

        MappedByteBuffer buffer = loadModelFile(file);
        Interpreter interpreter = new Interpreter(buffer);
        interpreters.put(modelName, interpreter);
        return interpreter;
    }

    private Interpreter loadModelFromAssets(String modelName) throws Exception {
        String assetPath = "models/" + modelName + ".tflite";
        MappedByteBuffer buffer = loadModelFileFromAssets(assetPath);
        Interpreter interpreter = new Interpreter(buffer);
        return interpreter;
    }

    private MappedByteBuffer loadModelFile(File file) throws Exception {
        FileInputStream inputStream = new FileInputStream(file);
        FileChannel channel = inputStream.getChannel();
        long startOffset = 0;
        long size = channel.size();
        return channel.map(FileChannel.MapMode.READ_ONLY, startOffset, size);
    }

    private MappedByteBuffer loadModelFileFromAssets(String assetPath) throws Exception {
        // Implementation to load from assets
        // This is more complex and depends on your asset structure
        throw new Exception("Asset loading not yet implemented");
    }
}
```

#### Step 1.2: Register the Module

Create `android/app/src/main/java/com/yoga/guru/OnDeviceMLPackage.java`:

```java
package com.yoga.guru;

import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class OnDeviceMLPackage implements ReactPackage {

    @Override
    public List<NativeModule> createNativeModules(ReactApplicationContext reactContext) {
        List<NativeModule> modules = new ArrayList<>();
        modules.add(new OnDeviceMLModule(reactContext));
        return modules;
    }

    @Override
    public List<ViewManager> createViewManagers(ReactApplicationContext reactContext) {
        return Collections.emptyList();
    }
}
```

#### Step 1.3: Register in MainApplication.java

In `android/app/src/main/java/com/yoga/guru/MainActivity.java` (or MainApplication.java for newer versions):

```java
@Override
protected List<ReactPackage> getPackages() {
    return Arrays.asList(
        new MainReactPackage(),
        new OnDeviceMLPackage()  // Add this line
    );
}
```

### 2. iOS Implementation

#### Step 2.1: Create Swift Module

Create `ios/YogaGuru/OnDeviceMLModule.swift`:

```swift
import Foundation

@objc(OnDeviceMLModule)
class OnDeviceMLModule: NSObject {

    @objc
    static func requiresMainQueueSetup() -> Bool {
        return false
    }

    @objc
    func predictData(_ options: [String: Any], 
                     resolve: @escaping RCTPromiseResolveBlock,
                     reject: @escaping RCTPromiseRejectBlock) {
        DispatchQueue.default.async {
            do {
                guard let modelName = options["model"] as? String else {
                    reject("INVALID_MODEL", "Model name is required", nil)
                    return
                }

                guard let keypointsArray = options["arg"] as? [NSNumber] else {
                    reject("INVALID_KEYPOINTS", "Keypoints array is required", nil)
                    return
                }

                // Convert to float array
                let keypoints = keypointsArray.map { $0.floatValue }

                // Load and run model
                let interpreter = try self.getInterpreter(modelName: modelName)
                let output = try interpreter.run(input: keypoints)

                resolve(output)
            } catch {
                reject("INFERENCE_ERROR", error.localizedDescription, error)
            }
        }
    }

    private func getInterpreter(modelName: String) throws -> TFLiteInterpreter {
        let modelPath = Bundle.main.path(forResource: modelName, ofType: "tflite", inDirectory: "models")
        guard let modelPath = modelPath else {
            throw NSError(domain: "Model", code: 0, userInfo: [NSLocalizedDescriptionKey: "Model not found"])
        }
        return try TFLiteInterpreter(modelPath: modelPath)
    }
}
```

#### Step 2.2: Create Bridging Header

Create `ios/YogaGuru/YogaGuru-Bridging-Header.h`:

```h
//
//  YogaGuru-Bridging-Header.h
//  YogaGuru
//

#ifndef YogaGuru_Bridging_Header_h
#define YogaGuru_Bridging_Header_h

#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>

#endif /* YogaGuru_Bridging_Header_h */
```

#### Step 2.3: Register in Info.plist

Add TensorFlow Lite framework to your Info.plist and build settings.

## Model File Organization

### Android

Place model files in `android/app/src/main/assets/models/`:

```
android/app/src/main/assets/
└── models/
    ├── downward_dog.tflite
    ├── warrior_i.tflite
    ├── triangle.tflite
    └── child_pose.tflite
```

### iOS

Add models to `ios/YogaGuru/Models/` and include in Build Phases → Copy Bundle Resources.

## Testing the Integration

```typescript
// In your component
import nativeModuleService from '../services/nativeModuleService';

const testPrediction = async () => {
  try {
    // Sample keypoint data (34 values for 17 keypoints × 2 coordinates)
    const testKeypoints = Array(34).fill(0.5);
    
    const result = await nativeModuleService.predictData('downward_dog', testKeypoints);
    console.log('Prediction result:', result);
  } catch (error) {
    console.error('Prediction failed:', error);
  }
};
```

## TensorFlow Lite Model Input/Output Format

### Input
- **Type**: Float32 array
- **Size**: Depends on model, typically 34 values (17 keypoints × 2 coordinates)
- **Format**: Flattened array of [x1, y1, x2, y2, ..., x17, y17]

### Output
- **Type**: Float32 (single confidence score)
- **Range**: 0.0 to 1.0
- **Interpretation**: 1.0 = pose matches perfectly, 0.0 = pose completely wrong

## Debugging

### Android
```bash
# View native logs
adb logcat | grep OnDeviceML
```

### iOS
```bash
# Use Xcode console
# Add breakpoints in OnDeviceMLModule.swift
```

## Common Issues

### Model not found
- Ensure model file exists in the correct directory
- Check file naming (case-sensitive on Linux/Android)
- Verify TFLite format is correct

### Inference failing
- Check input array size matches model input
- Verify keypoint coordinates are normalized (0-1) or in expected range
- Ensure model output shape matches expected (single float)

## Dependencies

### Android
```gradle
implementation 'org.tensorflow:tensorflow-lite:2.11.0'
```

### iOS
```
TensorFlow Lite (CocoaPods)
```

## References

- [TensorFlow Lite Android Documentation](https://www.tensorflow.org/lite/guide/android)
- [TensorFlow Lite iOS Documentation](https://www.tensorflow.org/lite/guide/ios)
- [React Native Native Modules](https://reactnative.dev/docs/native-modules-android)
