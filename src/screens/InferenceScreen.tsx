import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import Camera from '../components/Camera';
import BndBox from '../components/BndBox';
import { Pose } from '../types';

interface InferenceScreenProps {
  route: any;
  navigation: any;
}

/**
 * InferenceScreen
 * 
 * Main screen for pose estimation with camera preview and real-time keypoint overlay
 * Ports the functionality from lib/inference.dart to React Native
 */
const InferenceScreen: React.FC<InferenceScreenProps> = ({
  route,
  navigation,
}) => {
  const { title, model, customModel } = route.params || {
    title: 'Pose Detection',
    model: 'assets/models/posenet_mv1_075_float_from_checkpoints.tflite',
    customModel: 'yoga_classifier',
  };

  const [recognitions, setRecognitions] = useState<Pose[]>([]);
  const [imageHeight, setImageHeight] = useState(0);
  const [imageWidth, setImageWidth] = useState(0);

  const screen = Dimensions.get('window');
  const previewH = Math.max(imageHeight, imageWidth);
  const previewW = Math.min(imageHeight, imageWidth);

  /**
   * Handle recognition results from Camera component
   */
  const handleSetRecognitions = useCallback(
    (results: Pose[], height: number, width: number) => {
      setRecognitions(results);
      setImageHeight(height);
      setImageWidth(width);
    },
    []
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {/* Camera and overlays */}
      <View style={styles.cameraContainer}>
        <Camera
          onSetRecognitions={handleSetRecognitions}
          modelPath={model}
        />
        <BndBox
          results={recognitions}
          previewH={previewH}
          previewW={previewW}
          screenH={screen.height}
          screenW={screen.width}
          customModel={customModel}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 12,
    paddingBottom: 8,
    alignItems: 'center',
    backgroundColor: '#000',
    borderBottomColor: '#333',
    borderBottomWidth: 1,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
    position: 'relative',
  },
});

export default InferenceScreen;
