import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Pose } from '../types';
import nativeModuleService from '../services/nativeModuleService';

interface BndBoxProps {
  results: Pose[];
  previewH: number;
  previewW: number;
  screenH: number;
  screenW: number;
  customModel: string;
}

/**
 * BndBox Component
 * 
 * Renders PoseNet keypoints and pose accuracy feedback
 * Ports the functionality from lib/bndbox.dart to React Native
 */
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
  const [displayCounter, setDisplayCounter] = useState(0);
  const [inputArr, setInputArr] = useState<number[]>([]);

  /**
   * Calculate keypoint positions relative to screen coordinates
   * Mirrors the logic from bndbox.dart _renderKeypoints()
   */
  const calculateKeypointPosition = useCallback(
    (x: number, y: number) => {
      let scaleW: number;
      let scaleH: number;
      let screenX: number;
      let screenY: number;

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
    },
    [screenH, screenW, previewH, previewW]
  );

  /**
   * Render keypoint labels
   */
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
          <Animated.View
            key={`${keypoint.part}-${keypoint.position.x}-${keypoint.position.y}`}
            style={[
              styles.keypointLabel,
              {
                left: pos.x - 275,
                top: pos.y - 50,
              },
            ]}
          >
            <Text style={styles.keypointText}>● {keypoint.part}</Text>
          </Animated.View>
        );
      });
    });

    // Process predictions with collected pose data
    if (posesInputArr.length > 0) {
      setInputArr(posesInputArr);
      getPrediction(posesInputArr);
    }

    return keypoints;
  }, [results, calculateKeypointPosition]);

  /**
   * Get prediction from custom yoga model
   * This calls the custom model prediction service
   */
  const getPrediction = useCallback(async (poses: number[]) => {
    try {
      // Call native module to run the custom yoga classifier model
      // This mirrors the platform channel call from lib/bndbox.dart
      const result = await nativeModuleService.predictData(customModel, poses);
      
      setPercent(result);
      
      const label = result < 0.5 ? 'Wrong Pose' : `${(result * 100).toFixed(0)}%`;
      setLabel(label);
      
      updateCounter(result);
      
      console.log('Final Label:', result.toString());
    } catch (error) {
      console.error('Prediction failed:', error);
    }
  }, [customModel]);

  /**
   * Update the animated counter
   */
  const updateCounter = useCallback((perc: number) => {
    if (perc > 0.5) {
      counterValue.value = withTiming(
        Math.min(counterValue.value + perc / 100, 1),
        { duration: 500 }
      );
      setDisplayCounter((prev) => Math.min(prev + perc / 100, 1));
    }
  }, [counterValue]);

  const counterAnimatedStyle = useAnimatedStyle(() => {
    return {
      width: interpolate(
        counterValue.value,
        [0, 1],
        ['0%', '100%'],
        Extrapolate.CLAMP
      ),
    };
  });

  return (
    <View style={styles.container}>
      {/* Progress indicator section */}
      <View style={styles.bottomSection}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.progressContainer}>
          <Animated.View
            style={[
              styles.progressBar,
              counterAnimatedStyle,
            ]}
          />
        </View>
        <Text style={styles.percentText}>
          {(displayCounter * 100).toFixed(1)} %
        </Text>
      </View>

      {/* Keypoint overlays */}
      <View style={styles.keypointsContainer}>
        {renderKeypoints()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingVertical: 16,
  },
  label: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#00AA00',
    marginBottom: 16,
  },
  progressContainer: {
    width: '90%',
    height: 20,
    backgroundColor: '#333',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#00AA00',
    borderRadius: 10,
  },
  percentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  keypointsContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  keypointLabel: {
    position: 'absolute',
    width: 100,
    height: 15,
  },
  keypointText: {
    color: '#25D5FD',
    fontSize: 12,
  },
});

export default BndBox;
