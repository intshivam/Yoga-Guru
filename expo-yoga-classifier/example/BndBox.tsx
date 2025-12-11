import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { yogaClassifier } from './YogaClassifierHelper';

/**
 * Keypoint type matching PoseNet output
 */
interface Keypoint {
  x: number;
  y: number;
  part: string;
}

/**
 * Pose detection result from PoseNet
 */
interface PoseResult {
  keypoints: { [key: string]: Keypoint };
}

interface BndBoxProps {
  results: PoseResult[];
  previewH: number;
  previewW: number;
  screenH: number;
  screenW: number;
  customModel: string;
}

/**
 * BndBox component - React Native version of the Flutter BndBox widget
 * Displays pose keypoints and accuracy overlay
 */
export default function BndBox({
  results,
  previewH,
  previewW,
  screenH,
  screenW,
  customModel,
}: BndBoxProps) {
  const [label, setLabel] = useState('Wrong Pose');
  const [percent, setPercent] = useState(0);
  const [counter, setCounter] = useState(0);
  const inputArrRef = useRef<number[]>([]);

  useEffect(() => {
    // Initialize model on mount
    yogaClassifier.initialize(customModel).catch(err => {
      console.error('Failed to initialize model:', err);
    });
  }, [customModel]);

  useEffect(() => {
    if (results && results.length > 0) {
      processResults();
    }
  }, [results]);

  const processResults = async () => {
    const inputArr: number[] = [];

    // Process all keypoints from results
    results.forEach(result => {
      Object.values(result.keypoints).forEach(keypoint => {
        const { x, y } = transformCoordinates(keypoint.x, keypoint.y);
        inputArr.push(x);
        inputArr.push(y);
      });
    });

    // Get prediction
    try {
      const accuracy = await yogaClassifier.getPrediction(customModel, inputArr);
      setPercent(accuracy);
      
      // Format label (matches Flutter logic)
      const newLabel = accuracy < 0.5 
        ? 'Wrong Pose' 
        : `${(accuracy * 100).toFixed(0)}%`;
      setLabel(newLabel);

      // Update counter
      updateCounter(accuracy);

      console.log('Prediction result:', accuracy);
    } catch (error) {
      console.error('Prediction error:', error);
    }
  };

  const transformCoordinates = (x: number, y: number) => {
    let scaleW: number, scaleH: number;
    let transformedX: number, transformedY: number;

    if (screenH / screenW > previewH / previewW) {
      scaleW = (screenH / previewH) * previewW;
      scaleH = screenH;
      const difW = (scaleW - screenW) / scaleW;
      transformedX = (x - difW / 2) * scaleW;
      transformedY = y * scaleH;
    } else {
      scaleH = (screenW / previewW) * previewH;
      scaleW = screenW;
      const difH = (scaleH - screenH) / scaleH;
      transformedX = x * scaleW;
      transformedY = (y - difH / 2) * scaleH;
    }

    return { x: transformedX, y: transformedY };
  };

  const updateCounter = (perc: number) => {
    if (perc > 0.5) {
      setCounter(prevCounter => {
        const newCounter = prevCounter + perc / 100;
        return newCounter >= 1 ? 1.0 : newCounter;
      });
    }
  };

  const renderKeypoints = () => {
    if (!results || results.length === 0) return null;

    const keypointElements: JSX.Element[] = [];

    results.forEach((result, resultIndex) => {
      Object.entries(result.keypoints).forEach(([key, keypoint], index) => {
        let { x, y } = transformCoordinates(keypoint.x, keypoint.y);

        // Mirror correction for front camera (matches Flutter logic)
        if (x > 320) {
          const temp = x - 320;
          x = 320 - temp;
        } else {
          const temp = 320 - x;
          x = 320 + temp;
        }

        keypointElements.push(
          <View
            key={`${resultIndex}-${index}`}
            style={[
              styles.keypoint,
              {
                left: x - 275,
                top: y - 50,
              },
            ]}
          >
            <Text style={styles.keypointText}>● {keypoint.part}</Text>
          </View>
        );
      });
    });

    return keypointElements;
  };

  return (
    <View style={styles.container}>
      {/* Accuracy overlay at bottom */}
      <View style={styles.overlayContainer}>
        <View style={styles.labelContainer}>
          <Text style={styles.labelText}>{label}</Text>
        </View>
        
        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${counter * 100}%` },
              ]}
            />
            <Text style={styles.progressText}>
              {(counter * 100).toFixed(1)}%
            </Text>
          </View>
        </View>
      </View>

      {/* Keypoint markers */}
      <View style={styles.keypointsContainer}>
        {renderKeypoints()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  overlayContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingBottom: 16,
  },
  labelContainer: {
    paddingHorizontal: 32,
    marginBottom: 16,
  },
  labelText: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
  },
  progressContainer: {
    paddingHorizontal: 25,
    width: '100%',
  },
  progressBar: {
    height: 20,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    zIndex: 1,
  },
  keypointsContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  keypoint: {
    position: 'absolute',
    width: 100,
    height: 15,
  },
  keypointText: {
    color: '#25D5FD',
    fontSize: 12,
  },
});
