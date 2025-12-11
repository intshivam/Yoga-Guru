import React, { useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';

interface PosesScreenProps {
  route: any;
  navigation: any;
}

interface AsanaCard {
  name: string;
  category: string;
  color: string;
  description: string;
}

/**
 * PosesScreen
 * 
 * Displays available yoga poses/asanas for selection
 * When a pose is selected, navigates to InferenceScreen with model metadata
 * Ports the functionality from lib/poses.dart to React Native
 */
const PosesScreen: React.FC<PosesScreenProps> = ({ route, navigation }) => {
  const { title, model, asanas = [], color = '#FF6B6B' } = route.params || {
    title: 'Select Pose',
    model: 'assets/models/posenet_mv1_075_float_from_checkpoints.tflite',
    asanas: [
      { name: 'Downward Dog', category: 'Standing', color: '#FF6B6B' },
      { name: 'Warrior I', category: 'Standing', color: '#4ECDC4' },
      { name: 'Triangle', category: 'Standing', color: '#FFE66D' },
      { name: 'Child Pose', category: 'Resting', color: '#95E1D3' },
    ],
  };

  const screen = Dimensions.get('window');

  /**
   * Handle asana selection and navigate to inference
   */
  const handleSelectAsana = useCallback(
    (asanaName: string) => {
      navigation.navigate('Inference', {
        title: asanaName,
        model,
        customModel: asanaName.toLowerCase().replace(' ', '_'),
      });
    },
    [navigation, model]
  );

  const AsanaCard = ({ asana }: { asana: AsanaCard }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: asana.color }]}
      onPress={() => handleSelectAsana(asana.name)}
      activeOpacity={0.8}
    >
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{asana.name}</Text>
        <Text style={styles.cardSubtitle}>{asana.category}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {/* Asana list */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        scrollEventThrottle={16}
      >
        {asanas.map((asana: AsanaCard, index: number) => (
          <AsanaCard key={`${asana.name}-${index}`} asana={asana} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#000',
    borderBottomColor: '#333',
    borderBottomWidth: 1,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  cardContent: {
    alignItems: 'center',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardSubtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
});

export default PosesScreen;
