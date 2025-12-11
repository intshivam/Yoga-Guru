import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  Platform,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';

interface InferenceScreenProps {
  navigation: StackNavigationProp<any, 'Inference'>;
  route: {
    params: {
      title: string;
      model: string;
      customModel: string;
    };
  };
}

const InferenceScreen: React.FC<InferenceScreenProps> = ({ navigation, route }) => {
  const { title, model, customModel } = route.params;
  const [hasPermission, setHasPermission] = useState<boolean | null>(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [accuracy, setAccuracy] = useState(0);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const cameraRef = useRef<any>(null);

  React.useEffect(() => {
    // Camera permissions handled automatically in demo mode
  }, []);

  const handleStartInference = async () => {
    if (!cameraRef.current) return;
    
    setIsProcessing(true);
    setIsCameraActive(true);
    
    try {
      // Simulate pose detection processing
      // In a real implementation, this would:
      // 1. Capture camera frame
      // 2. Run pose estimation using TensorFlow Lite
      // 3. Run custom yoga classifier
      // 4. Update accuracy score
      let currentAccuracy = 0;
      const interval = setInterval(() => {
        currentAccuracy += Math.random() * 15;
        if (currentAccuracy >= 95) {
          currentAccuracy = 95;
          clearInterval(interval);
          setIsProcessing(false);
          Alert.alert(
            'Great Job!',
            `You achieved ${Math.round(currentAccuracy)}% accuracy in ${title} pose!`,
            [
              {
                text: 'Try Again',
                onPress: () => {
                  setAccuracy(0);
                  setIsCameraActive(false);
                }
              },
              {
                text: 'Next Pose',
                onPress: () => navigation.goBack()
              }
            ]
          );
        }
        setAccuracy(Math.min(currentAccuracy, 95));
      }, 500);

    } catch (error) {
      console.error('Inference error:', error);
      Alert.alert('Error', 'Failed to process pose. Please try again.');
      setIsProcessing(false);
      setIsCameraActive(false);
    }
  };

  const handleStopInference = () => {
    setIsProcessing(false);
    setIsCameraActive(false);
    setAccuracy(0);
  };

  if (hasPermission === null) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Camera access denied</Text>
        <TouchableOpacity
          style={styles.permissionButton}
          onPress={() => {
            // Handle camera permission in demo mode
            setHasPermission(true);
          }}
        >
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Camera View */}
      <View style={styles.cameraContainer}>
        {isCameraActive ? (
          <View style={styles.camera}>
            {/* Pose overlay would go here in a real implementation */}
            <View style={styles.poseOverlay}>
              <Text style={styles.overlayText}>
                Position yourself in the frame
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.cameraPlaceholder}>
            <Text style={styles.placeholderText}>
              Camera will appear here
            </Text>
          </View>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        {/* Accuracy Display */}
        <View style={styles.accuracyContainer}>
          <Text style={styles.accuracyLabel}>Accuracy</Text>
          <View style={styles.accuracyBar}>
            <View 
              style={[
                styles.accuracyFill,
                { width: `${accuracy}%` }
              ]} 
            />
          </View>
          <Text style={styles.accuracyValue}>{Math.round(accuracy)}%</Text>
        </View>

        {/* Model Info */}
        <View style={styles.modelInfo}>
          <Text style={styles.modelLabel}>Model:</Text>
          <Text style={styles.modelValue}>{model}</Text>
          <Text style={styles.modelLabel}>Pose:</Text>
          <Text style={styles.modelValue}>{customModel}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          {!isProcessing ? (
            <TouchableOpacity
              style={[styles.actionButton, styles.startButton]}
              onPress={handleStartInference}
            >
              <Text style={styles.buttonText}>Start Inference</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.actionButton, styles.stopButton]}
              onPress={handleStopInference}
            >
              <Text style={styles.buttonText}>Stop</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    padding: 20,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  permissionButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
  },
  header: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
    paddingHorizontal: 20,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 60,
  },
  cameraContainer: {
    flex: 1,
    margin: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  camera: {
    flex: 1,
  },
  cameraPlaceholder: {
    flex: 1,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  placeholderText: {
    color: '#ffffff',
    fontSize: 16,
  },
  poseOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 20,
    borderRadius: 8,
  },
  overlayText: {
    color: '#ffffff',
    fontSize: 16,
    textAlign: 'center',
  },
  controlsContainer: {
    padding: 20,
    backgroundColor: '#111111',
  },
  accuracyContainer: {
    marginBottom: 20,
  },
  accuracyLabel: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 8,
  },
  accuracyBar: {
    height: 8,
    backgroundColor: '#333333',
    borderRadius: 4,
    marginBottom: 8,
  },
  accuracyFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  accuracyValue: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modelInfo: {
    marginBottom: 20,
  },
  modelLabel: {
    color: '#888888',
    fontSize: 14,
    marginTop: 8,
  },
  modelValue: {
    color: '#ffffff',
    fontSize: 12,
  },
  buttonsContainer: {
    alignItems: 'center',
  },
  actionButton: {
    padding: 15,
    borderRadius: 8,
    minWidth: 150,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#4CAF50',
  },
  stopButton: {
    backgroundColor: '#f44336',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default InferenceScreen;