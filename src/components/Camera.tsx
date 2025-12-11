import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Pose } from '../types';
import poseNetService from '../services/poseNetService';

interface CameraProps {
  onSetRecognitions: (recognitions: Pose[], height: number, width: number) => void;
  modelPath?: string;
}

/**
 * Camera Component
 * 
 * Handles camera setup, frame capture, and PoseNet inference
 * Ports the functionality from lib/camera.dart to React Native
 */
const Camera: React.FC<CameraProps> = ({ 
  onSetRecognitions,
  modelPath = 'assets/models/posenet_mv1_075_float_from_checkpoints.tflite'
}) => {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [isDetecting, setIsDetecting] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const screenDimensions = Dimensions.get('window');

  /**
   * Request camera permissions on component mount
   */
  useEffect(() => {
    (async () => {
      if (!permission?.granted) {
        const result = await requestPermission();
        if (result.granted) {
          // Initialize PoseNet model once permission is granted
          await poseNetService.loadModel(modelPath);
        }
      }
    })();
  }, [permission?.granted, requestPermission, modelPath]);

  /**
   * Handle camera being ready to use
   */
  const handleCameraReady = useCallback(async () => {
    setCameraReady(true);
    // Ensure model is loaded
    const loaded = await poseNetService.loadModel(modelPath);
    if (!loaded) {
      console.error('Failed to load PoseNet model');
    }
  }, [modelPath]);

  /**
   * Process camera frame through PoseNet
   * This is called on every frame from the camera
   */
  const handleCameraFrame = useCallback(
    async (frame: any) => {
      if (!isDetecting && cameraReady) {
        setIsDetecting(true);

        try {
          const startTime = Date.now();

          // Run PoseNet inference
          const recognitions = await poseNetService.runPoseNetOnFrame(
            frame,
            frame.height,
            frame.width,
            {
              numResults: 1,
              threshold: 0.2,
              nmsRadius: 10,
              rotation: -90,
            }
          );

          const endTime = Date.now();
          console.log(`Detection took ${endTime - startTime}ms`);

          // Update parent component with results
          onSetRecognitions(recognitions, frame.height, frame.width);
        } catch (error) {
          console.error('PoseNet inference error:', error);
        } finally {
          setIsDetecting(false);
        }
      }
    },
    [isDetecting, cameraReady, onSetRecognitions]
  );

  /**
   * Calculate camera aspect ratio and scaling
   */
  const calculateCameraLayout = () => {
    const screenHeight = screenDimensions.height;
    const screenWidth = screenDimensions.width;
    
    // Camera frame dimensions (typical high resolution preset)
    const previewHeight = 1920;
    const previewWidth = 1080;

    const screenRatio = screenHeight / screenWidth;
    const previewRatio = previewHeight / previewWidth;

    let maxHeight: number;
    let maxWidth: number;

    if (screenRatio > previewRatio) {
      maxHeight = (screenHeight / previewHeight) * previewWidth;
      maxWidth = screenWidth;
    } else {
      maxHeight = screenHeight;
      maxWidth = (screenWidth / previewWidth) * previewHeight;
    }

    return { maxHeight, maxWidth };
  };

  if (!permission?.granted) {
    return <View style={styles.container} />;
  }

  const { maxHeight, maxWidth } = calculateCameraLayout();

  return (
    <View style={[styles.container, { maxHeight, maxWidth }]}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFillObject}
        facing="front"
        mode="picture"
        onCameraReady={handleCameraReady}
        onFrame={handleCameraFrame}
        videoStabilizationMode="cinematic"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    overflow: 'hidden',
  },
});

export default Camera;
