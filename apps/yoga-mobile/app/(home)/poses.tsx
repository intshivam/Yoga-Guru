import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const POSES_DATA: { [key: string]: { name: string; image: string }[] } = {
  beginner: [
    { name: 'Tadasana', image: require('@/assets/poses/Tadasana.png') },
    { name: 'Sukhasana', image: require('@/assets/poses/Sukhasana.png') },
    { name: 'Trikonasana', image: require('@/assets/poses/Trikonasana.png') },
  ],
  intermediate: [
    { name: 'Virbhadrasana', image: require('@/assets/poses/Virbhadrasana.png') },
    { name: 'Vrikshasana', image: require('@/assets/poses/Vrikshasana.png') },
    { name: 'Padhastasana', image: require('@/assets/poses/Padhastasana.png') },
  ],
  advanced: [
    { name: 'Bakasana', image: require('@/assets/poses/Bakasana.png') },
    { name: 'Mayurasana', image: require('@/assets/poses/Mayurasana.png') },
    { name: 'Sirsasana', image: require('@/assets/poses/Sirsasana.png') },
  ],
};

export default function PosesScreen() {
  const { difficulty } = useLocalSearchParams<{ difficulty: string }>();
  const poses = POSES_DATA[difficulty || 'beginner'] || [];

  const handleSelectPose = (pose: (typeof poses)[0]) => {
    router.push({
      pathname: '/(home)/inference',
      params: { pose: pose.name, difficulty },
    });
  };

  const renderPoseCard = ({ item }: { item: (typeof poses)[0] }) => (
    <TouchableOpacity
      style={styles.poseCard}
      onPress={() => handleSelectPose(item)}
    >
      <Image source={item.image} style={styles.poseImage} />
      <View style={styles.poseInfo}>
        <Text style={styles.poseName}>{item.name}</Text>
        <View style={styles.practiceButton}>
          <Text style={styles.practiceButtonText}>Practice</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {difficulty?.charAt(0).toUpperCase() + difficulty?.slice(1)} Poses
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={poses}
        renderItem={renderPoseCard}
        keyExtractor={(item) => item.name}
        scrollEnabled={true}
        contentContainerStyle={styles.listContent}
      />
    </View>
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
  listContent: {
    padding: 20,
  },
  poseCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
  },
  poseImage: {
    width: '100%',
    height: 250,
    backgroundColor: '#222',
  },
  poseInfo: {
    padding: 15,
  },
  poseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  practiceButton: {
    backgroundColor: '#4a7c8c',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 6,
  },
  practiceButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 8,
  },
});
