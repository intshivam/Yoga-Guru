import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { predictData, preloadModel } from 'expo-yoga-classifier';

// Sample test data - these would come from PoseNet in a real app
const SAMPLE_KEYPOINTS = {
  correct_pose: [
    0.5, 0.2,   // nose
    0.45, 0.18, // left eye
    0.55, 0.18, // right eye
    0.4, 0.2,   // left ear
    0.6, 0.2,   // right ear
    0.3, 0.4,   // left shoulder
    0.7, 0.4,   // right shoulder
    0.2, 0.6,   // left elbow
    0.8, 0.6,   // right elbow
    0.15, 0.8,  // left wrist
    0.85, 0.8,  // right wrist
    0.35, 0.7,  // left hip
    0.65, 0.7,  // right hip
    0.35, 0.9,  // left knee
    0.65, 0.9,  // right knee
    0.35, 1.0,  // left ankle
    0.65, 1.0,  // right ankle
  ],
  wrong_pose: [
    0.5, 0.3,
    0.4, 0.25,
    0.6, 0.25,
    0.3, 0.3,
    0.7, 0.3,
    0.4, 0.5,
    0.6, 0.5,
    0.45, 0.7,
    0.55, 0.7,
    0.45, 0.9,
    0.55, 0.9,
    0.45, 0.6,
    0.55, 0.6,
    0.45, 0.8,
    0.55, 0.8,
    0.45, 1.0,
    0.55, 1.0,
  ],
};

interface TestResult {
  modelName: string;
  keypoints: number[];
  accuracy: number;
  timestamp: Date;
  duration: number;
}

export default function TestScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Preload model on component mount
    loadModel();
  }, []);

  const loadModel = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await preloadModel('yoga_classifier');
      setModelLoaded(true);
    } catch (err) {
      setError(`Failed to load model: ${err}`);
    } finally {
      setIsLoading(false);
    }
  };

  const runTest = async (testName: string, keypoints: number[]) => {
    try {
      setIsLoading(true);
      setError(null);

      const startTime = Date.now();
      const accuracy = await predictData('yoga_classifier', keypoints);
      const duration = Date.now() - startTime;

      const result: TestResult = {
        modelName: 'yoga_classifier',
        keypoints,
        accuracy,
        timestamp: new Date(),
        duration,
      };

      setTestResults(prev => [result, ...prev]);
    } catch (err) {
      setError(`Test failed: ${err}`);
    } finally {
      setIsLoading(false);
    }
  };

  const clearResults = () => {
    setTestResults([]);
    setError(null);
  };

  const getResultColor = (accuracy: number) => {
    if (accuracy >= 0.8) return '#4CAF50'; // Green
    if (accuracy >= 0.5) return '#FFC107'; // Amber
    return '#F44336'; // Red
  };

  const getResultLabel = (accuracy: number) => {
    if (accuracy >= 0.8) return 'Excellent';
    if (accuracy >= 0.5) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Yoga Classifier Test Screen</Text>
        <Text style={styles.subtitle}>
          Test the TensorFlow Lite model with sample keypoints
        </Text>
      </View>

      {/* Model Status */}
      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>Model Status:</Text>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusIndicator,
              { backgroundColor: modelLoaded ? '#4CAF50' : '#F44336' },
            ]}
          />
          <Text style={styles.statusText}>
            {modelLoaded ? 'Loaded' : 'Not Loaded'}
          </Text>
        </View>
        {!modelLoaded && (
          <TouchableOpacity style={styles.button} onPress={loadModel}>
            <Text style={styles.buttonText}>Load Model</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Test Buttons */}
      <View style={styles.testButtons}>
        <Text style={styles.sectionTitle}>Run Tests</Text>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => runTest('Correct Pose', SAMPLE_KEYPOINTS.correct_pose)}
          disabled={!modelLoaded || isLoading}
        >
          <Text style={styles.buttonText}>Test Correct Pose</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => runTest('Wrong Pose', SAMPLE_KEYPOINTS.wrong_pose)}
          disabled={!modelLoaded || isLoading}
        >
          <Text style={styles.buttonText}>Test Wrong Pose</Text>
        </TouchableOpacity>

        {testResults.length > 0 && (
          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={clearResults}
          >
            <Text style={styles.buttonText}>Clear Results</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Loading Indicator */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>Processing...</Text>
        </View>
      )}

      {/* Error Display */}
      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Test Results */}
      {testResults.length > 0 && (
        <View style={styles.resultsSection}>
          <Text style={styles.sectionTitle}>Test Results</Text>
          {testResults.map((result, index) => (
            <View key={index} style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <Text style={styles.resultTime}>
                  {result.timestamp.toLocaleTimeString()}
                </Text>
                <Text style={styles.resultDuration}>{result.duration}ms</Text>
              </View>
              
              <View style={styles.resultBody}>
                <Text style={styles.resultModel}>Model: {result.modelName}</Text>
                <Text style={styles.resultKeypoints}>
                  Keypoints: {result.keypoints.length / 2} points
                </Text>
              </View>

              <View style={styles.resultFooter}>
                <Text
                  style={[
                    styles.resultAccuracy,
                    { color: getResultColor(result.accuracy) },
                  ]}
                >
                  {(result.accuracy * 100).toFixed(1)}%
                </Text>
                <Text
                  style={[
                    styles.resultLabel,
                    { color: getResultColor(result.accuracy) },
                  ]}
                >
                  {getResultLabel(result.accuracy)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={styles.instructionsTitle}>How to Use</Text>
        <Text style={styles.instructionsText}>
          1. Ensure the model is loaded (green indicator)
        </Text>
        <Text style={styles.instructionsText}>
          2. Tap "Test Correct Pose" to test with good pose keypoints
        </Text>
        <Text style={styles.instructionsText}>
          3. Tap "Test Wrong Pose" to test with poor pose keypoints
        </Text>
        <Text style={styles.instructionsText}>
          4. Compare results with Flutter implementation for parity
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#2196F3',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  statusCard: {
    margin: 15,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  statusText: {
    fontSize: 14,
    color: '#666',
  },
  testButtons: {
    margin: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: '#4CAF50',
  },
  secondaryButton: {
    backgroundColor: '#FF9800',
  },
  clearButton: {
    backgroundColor: '#757575',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
  errorCard: {
    margin: 15,
    padding: 15,
    backgroundColor: '#FFEBEE',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  errorText: {
    color: '#C62828',
    fontSize: 14,
  },
  resultsSection: {
    margin: 15,
  },
  resultCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  resultTime: {
    fontSize: 12,
    color: '#999',
  },
  resultDuration: {
    fontSize: 12,
    color: '#999',
  },
  resultBody: {
    marginBottom: 10,
  },
  resultModel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  resultKeypoints: {
    fontSize: 14,
    color: '#666',
  },
  resultFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  resultAccuracy: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  instructions: {
    margin: 15,
    padding: 15,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    marginBottom: 30,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#1565C0',
  },
  instructionsText: {
    fontSize: 14,
    color: '#1976D2',
    marginBottom: 5,
  },
});
