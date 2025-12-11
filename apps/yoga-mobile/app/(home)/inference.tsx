import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function InferenceScreen() {
  const { pose, difficulty } = useLocalSearchParams<{ pose: string; difficulty: string }>();
  const [isRecording, setIsRecording] = useState(false);
  const [accuracy, setAccuracy] = useState(0);

  const handleStartInference = () => {
    setIsRecording(true);
    // Placeholder for actual TensorFlow Lite inference
    // Simulate inference result after 2 seconds
    setTimeout(() => {
      setAccuracy(Math.floor(Math.random() * 40 + 60)); // Random accuracy between 60-100
    }, 2000);
  };

  const handleStopInference = () => {
    setIsRecording(false);
  };

  const handleFinish = () => {
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{pose}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.cameraPlaceholder}>
          <Ionicons name="camera" size={48} color="#666" />
          <Text style={styles.cameraText}>Camera View</Text>
          <Text style={styles.cameraSubtext}>(TensorFlow Lite Inference would render here)</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Pose: {pose}</Text>
          <Text style={styles.infoText}>Difficulty: {difficulty}</Text>
        </View>

        {accuracy > 0 && (
          <View style={styles.accuracyCard}>
            <Text style={styles.accuracyLabel}>Accuracy</Text>
            <Text style={styles.accuracyValue}>{accuracy}%</Text>
            <View style={styles.accuracyBar}>
              <View
                style={[styles.accuracyFill, { width: `${accuracy}%` }]}
              />
            </View>
          </View>
        )}

        <View style={styles.controls}>
          {!isRecording ? (
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartInference}
            >
              <Ionicons name="play" size={24} color="#fff" />
              <Text style={styles.buttonText}>Start Inference</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleStopInference}
            >
              <Ionicons name="stop" size={24} color="#fff" />
              <Text style={styles.buttonText}>Stop</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.finishButton}
            onPress={handleFinish}
          >
            <Text style={styles.finishButtonText}>Back to Poses</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    padding: 20,
  },
  cameraPlaceholder: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    height: 350,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  cameraText: {
    color: '#888',
    fontSize: 16,
    marginTop: 12,
  },
  cameraSubtext: {
    color: '#666',
    fontSize: 12,
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#aaa',
  },
  accuracyCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  accuracyLabel: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 8,
  },
  accuracyValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4a7c8c',
    marginBottom: 12,
  },
  accuracyBar: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    overflow: 'hidden',
  },
  accuracyFill: {
    height: '100%',
    backgroundColor: '#4a7c8c',
  },
  controls: {
    marginTop: 20,
  },
  startButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  stopButton: {
    backgroundColor: '#f44336',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  finishButton: {
    backgroundColor: '#555',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  finishButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
