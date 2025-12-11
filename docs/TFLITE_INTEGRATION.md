# TensorFlow Lite PoseNet Integration Guide

This document provides detailed instructions for integrating TensorFlow Lite PoseNet inference into the Expo app.

## Overview

The `poseNetService.ts` currently has placeholder functionality. This guide shows how to implement actual TFLite inference using three different approaches.

## Approach 1: react-native-tflite (Recommended)

### Installation

```bash
npm install react-native-tflite
```

Update `app.json`:
```json
{
  "expo": {
    "plugins": [
      [
        "react-native-tflite",
        {
          "models": [
            "assets/models/posenet_mv1_075_float_from_checkpoints.tflite"
          ]
        }
      ]
    ]
  }
}
```

### Implementation

Update `src/services/poseNetService.ts`:

```typescript
import { NativeModules } from 'react-native';
import { Pose } from '../types';

const { TensorFlowLite } = NativeModules;

export class PoseNetService {
  private modelLoaded = false;
  private modelPath = 'assets/models/posenet_mv1_075_float_from_checkpoints.tflite';

  async loadModel(modelPath?: string): Promise<boolean> {
    try {
      if (modelPath) {
        this.modelPath = modelPath;
      }

      // Load TFLite model
      await TensorFlowLite.loadModel({
        modelPath: this.modelPath,
        inputSize: 257,  // PoseNet input size
      });

      this.modelLoaded = true;
      console.log('PoseNet model loaded');
      return true;
    } catch (error) {
      console.error('Failed to load PoseNet model:', error);
      return false;
    }
  }

  async runPoseNetOnFrame(
    frameData: any,
    imageHeight: number,
    imageWidth: number,
    options?: {
      numResults?: number;
      threshold?: number;
      nmsRadius?: number;
      rotation?: number;
    }
  ): Promise<Pose[]> {
    if (!this.modelLoaded) {
      throw new Error('PoseNet model not loaded');
    }

    try {
      const result = await TensorFlowLite.runPoseNetOnFrame({
        bytesList: frameData.planes.map((plane: any) => plane.bytes),
        imageHeight,
        imageWidth,
        numResults: options?.numResults ?? 1,
        threshold: options?.threshold ?? 0.2,
        nmsRadius: options?.nmsRadius ?? 10,
        rotation: options?.rotation ?? -90,
      });

      return this.parsePoseNetOutput(result);
    } catch (error) {
      console.error('PoseNet inference failed:', error);
      throw error;
    }
  }

  private parsePoseNetOutput(output: any): Pose[] {
    // Parse TFLite output format
    // Output is typically an array of poses with keypoints
    
    const poses: Pose[] = [];

    if (Array.isArray(output)) {
      output.forEach((poseData: any) => {
        const pose: Pose = {
          score: poseData.score || 0,
          keypoints: [],
        };

        // Parse keypoints
        if (poseData.keypoints && Array.isArray(poseData.keypoints)) {
          poseData.keypoints.forEach((keypoint: any) => {
            pose.keypoints.push({
              part: keypoint.part || '',
              position: {
                x: keypoint.position?.x || 0,
                y: keypoint.position?.y || 0,
              },
              score: keypoint.score || 0,
            });
          });
        }

        poses.push(pose);
      });
    }

    return poses;
  }

  cleanup(): void {
    this.modelLoaded = false;
    // Optionally release TFLite resources
  }
}

export default new PoseNetService();
```

### Model Format

For react-native-tflite, ensure your model:
- Is TensorFlow Lite format (.tflite)
- Has been optimized for mobile (quantized recommended)
- Input: uint8 image [1, 257, 257, 3]
- Output: heatmaps and offsets for keypoint detection

## Approach 2: Custom Native Module

### Android Implementation

Create `android/app/src/main/java/com/yoga/guru/PoseNetModule.java`:

```java
package com.yoga.guru;

import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.bridge.ReadableMap;

import org.tensorflow.lite.Interpreter;
import org.tensorflow.lite.support.image.ImageProcessor;
import org.tensorflow.lite.support.image.TensorImage;
import org.tensorflow.lite.support.image.ops.ResizeOp;

import java.io.File;
import java.io.FileInputStream;
import java.nio.MappedByteBuffer;
import java.nio.channels.FileChannel;
import java.util.HashMap;

public class PoseNetModule implements NativeModule {
    private static final String NAME = "PoseNetModule";
    private ReactApplicationContext mContext;
    private Interpreter interpreter;
    private ImageProcessor imageProcessor;

    PoseNetModule(ReactApplicationContext context) {
        mContext = context;
        this.imageProcessor = new ImageProcessor.Builder()
            .add(new ResizeOp(257, 257, ResizeOp.ResizeMethod.BILINEAR))
            .build();
    }

    @Override
    public String getName() {
        return NAME;
    }

    @ReactMethod
    public void loadModel(ReadableMap options, Promise promise) {
        try {
            String modelPath = options.getString("modelPath");
            File file = new File(mContext.getFilesDir(), modelPath);
            
            if (!file.exists()) {
                // Try assets
                loadModelFromAssets(modelPath);
            } else {
                MappedByteBuffer buffer = loadModelFile(file);
                interpreter = new Interpreter(buffer);
            }
            
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("MODEL_ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void runPoseNetOnFrame(ReadableMap options, Promise promise) {
        try {
            if (interpreter == null) {
                promise.reject("NO_MODEL", "Model not loaded");
                return;
            }

            ReadableArray bytesList = options.getArray("bytesList");
            int imageHeight = options.getInt("imageHeight");
            int imageWidth = options.getInt("imageWidth");

            // Convert byte arrays to TensorImage
            byte[] imageBytes = new byte[bytesList.size()];
            for (int i = 0; i < bytesList.size(); i++) {
                imageBytes[i] = (byte) bytesList.getInt(i);
            }

            TensorImage tensorImage = new TensorImage();
            tensorImage.load(imageBytes, imageHeight, imageWidth, 3);

            // Process image (resize to 257x257)
            TensorImage processedImage = imageProcessor.process(tensorImage);

            // Prepare output buffer
            float[][][][] heatmaps = new float[1][33][33][17];
            float[][][][] offsets = new float[1][33][33][34];

            // Run inference
            Object[] outputArray = {heatmaps, offsets};
            interpreter.runForMultipleInputsOutputs(
                new Object[]{processedImage.getBuffer()},
                outputArray
            );

            // Parse results
            WritableArray poses = parseKeypointsFromOutput(
                heatmaps,
                offsets,
                imageHeight,
                imageWidth,
                options
            );

            promise.resolve(poses);
        } catch (Exception e) {
            promise.reject("INFERENCE_ERROR", e.getMessage());
        }
    }

    private WritableArray parseKeypointsFromOutput(
        float[][][][] heatmaps,
        float[][][][] offsets,
        int imageHeight,
        int imageWidth,
        ReadableMap options
    ) {
        WritableArray poses = Arguments.createArray();

        // Find peaks in heatmaps
        float threshold = (float) options.getDouble("threshold");
        int[][] peaks = findPeaks(heatmaps[0], threshold);

        // Decode keypoints using offsets
        WritableArray keypoints = Arguments.createArray();
        String[] keypointNames = {
            "nose", "leftEye", "rightEye", "leftEar", "rightEar",
            "leftShoulder", "rightShoulder", "leftElbow", "rightElbow",
            "leftWrist", "rightWrist", "leftHip", "rightHip",
            "leftKnee", "rightKnee", "leftAnkle", "rightAnkle"
        };

        for (int i = 0; i < peaks.length; i++) {
            int y = peaks[i][0];
            int x = peaks[i][1];

            WritableMap keypoint = Arguments.createMap();
            keypoint.putString("part", keypointNames[i]);

            WritableMap position = Arguments.createMap();
            position.putDouble("x", (double) x / imageWidth);
            position.putDouble("y", (double) y / imageHeight);
            keypoint.putMap("position", position);

            keypoint.putDouble("score", heatmaps[0][y][x][i]);
            keypoints.pushMap(keypoint);
        }

        WritableMap pose = Arguments.createMap();
        pose.putArray("keypoints", keypoints);
        pose.putDouble("score", 0.5);
        poses.pushMap(pose);

        return poses;
    }

    private int[][] findPeaks(float[][][] heatmaps, float threshold) {
        // Simplified peak finding
        int[][] peaks = new int[17][2];
        
        for (int k = 0; k < 17; k++) {
            float maxScore = 0;
            int maxY = 0, maxX = 0;

            for (int y = 0; y < heatmaps.length; y++) {
                for (int x = 0; x < heatmaps[0].length; x++) {
                    if (heatmaps[y][x][k] > maxScore && heatmaps[y][x][k] > threshold) {
                        maxScore = heatmaps[y][x][k];
                        maxY = y;
                        maxX = x;
                    }
                }
            }

            peaks[k][0] = maxY;
            peaks[k][1] = maxX;
        }

        return peaks;
    }

    private MappedByteBuffer loadModelFile(File file) throws Exception {
        FileInputStream inputStream = new FileInputStream(file);
        FileChannel channel = inputStream.getChannel();
        long startOffset = 0;
        long size = channel.size();
        return channel.map(FileChannel.MapMode.READ_ONLY, startOffset, size);
    }

    private void loadModelFromAssets(String assetPath) throws Exception {
        // Implementation for loading from assets
        throw new Exception("Asset loading not yet implemented");
    }
}
```

Register in `MainActivity.java` or package.

### TypeScript Interface

Update `src/services/poseNetService.ts`:

```typescript
import { NativeModules } from 'react-native';
import { Pose } from '../types';

const { PoseNetModule } = NativeModules;

export class PoseNetService {
  // ... existing code ...

  async runPoseNetOnFrame(
    frameData: any,
    imageHeight: number,
    imageWidth: number,
    options?: any
  ): Promise<Pose[]> {
    if (!this.modelLoaded) {
      throw new Error('PoseNet model not loaded');
    }

    try {
      const result = await PoseNetModule.runPoseNetOnFrame({
        bytesList: frameData.planes.map((plane: any) => plane.bytes),
        imageHeight,
        imageWidth,
        numResults: options?.numResults ?? 1,
        threshold: options?.threshold ?? 0.2,
        nmsRadius: options?.nmsRadius ?? 10,
        rotation: options?.rotation ?? -90,
      });

      return result;
    } catch (error) {
      console.error('PoseNet inference failed:', error);
      throw error;
    }
  }
}
```

## Approach 3: ONNX Runtime (Web Compatible)

For better web support and optional on-device inference:

```bash
npm install onnxruntime-web
```

### Implementation

```typescript
import * as ort from 'onnxruntime-web';
import { Pose } from '../types';

export class PoseNetService {
  private session: ort.InferenceSession | null = null;
  private modelPath = 'assets/models/posenet.onnx';

  async loadModel(modelPath?: string): Promise<boolean> {
    try {
      if (modelPath) {
        this.modelPath = modelPath;
      }

      this.session = await ort.InferenceSession.create(this.modelPath);
      console.log('PoseNet ONNX model loaded');
      return true;
    } catch (error) {
      console.error('Failed to load PoseNet model:', error);
      return false;
    }
  }

  async runPoseNetOnFrame(
    frameData: any,
    imageHeight: number,
    imageWidth: number,
    options?: any
  ): Promise<Pose[]> {
    if (!this.session) {
      throw new Error('PoseNet model not loaded');
    }

    try {
      // Prepare input tensor
      const inputTensor = this.prepareInputTensor(
        frameData,
        imageHeight,
        imageWidth
      );

      // Run inference
      const feeds = { input: inputTensor };
      const results = await this.session.run(feeds);

      // Parse output
      const poses = this.parseONNXOutput(
        results,
        imageHeight,
        imageWidth
      );

      return poses;
    } catch (error) {
      console.error('PoseNet inference failed:', error);
      throw error;
    }
  }

  private prepareInputTensor(
    frameData: any,
    height: number,
    width: number
  ): ort.Tensor {
    // Convert frame to float32 tensor
    const pixelCount = height * width * 3;
    const floatArray = new Float32Array(pixelCount);

    // Normalize and convert
    // ... implementation details ...

    return new ort.Tensor('float32', floatArray, [1, height, width, 3]);
  }

  private parseONNXOutput(
    results: Record<string, ort.Tensor>,
    imageHeight: number,
    imageWidth: number
  ): Pose[] {
    // Parse ONNX model output
    // ... implementation details ...
    return [];
  }
}
```

## Choosing an Approach

| Approach | Pros | Cons | Best For |
|----------|------|------|----------|
| react-native-tflite | Easy, native performance | Limited documentation | Fast development |
| Custom Module | Maximum control, optimization | More development time | Production apps |
| ONNX Runtime | Web compatible, standardized | Slower, larger models | Cross-platform |

## Model Optimization

### Quantization

Reduce model size and improve inference speed:

```bash
# Using TensorFlow Lite converter
tflite_convert \
  --output_file=posenet_quantized.tflite \
  --saved_model_dir=posenet_model \
  --inference_type=QUANTIZED_UINT8 \
  --inference_input_type=QUANTIZED_UINT8
```

### Pruning

Remove unnecessary connections:

```python
import tensorflow as tf
from tensorflow_model_optimization.sparsity import keras as sparsity

# Apply pruning
pruned_model = sparsity.prune_low_magnitude(model)
```

## Performance Benchmarks

Expected inference times on various devices:

| Device | Model | Latency |
|--------|-------|---------|
| Pixel 6 | PoseNet (MVP) | 30-50ms |
| iPhone 14 | PoseNet (MVP) | 20-40ms |
| Samsung A12 | PoseNet (MVP) | 100-150ms |

## Debugging

### Enable Profiling

```typescript
// In poseNetService.ts
const startTime = performance.now();
// ... inference code ...
const duration = performance.now() - startTime;
console.log(`Inference took ${duration.toFixed(2)}ms`);
```

### Check Output

```typescript
console.log('Inference results:', results);
console.log('Number of keypoints:', results[0]?.keypoints.length);
```

## References

- [TensorFlow Lite Guide](https://www.tensorflow.org/lite/guide)
- [PoseNet on TFLite](https://www.tensorflow.org/lite/examples/pose_estimation/overview)
- [ONNX Runtime](https://onnxruntime.ai/)
- [React Native TFLite](https://github.com/react-native-tflite/react-native-tflite)
