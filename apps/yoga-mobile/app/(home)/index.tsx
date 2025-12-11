import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { useUser } from '@/contexts/UserContext';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const { user, clearUser } = useUser();

  const handleDifficultySelect = (difficulty: string) => {
    router.push({
      pathname: '/(home)/poses',
      params: { difficulty },
    });
  };

  const handleLogout = async () => {
    await clearUser();
    router.replace('/(auth)/login');
  };

  const handleProfile = () => {
    router.push('/(home)/profile');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Yoga Guru</Text>
        <TouchableOpacity style={styles.profileButton} onPress={handleProfile}>
          {user.photoUrl ? (
            <Image source={{ uri: user.photoUrl }} style={styles.profileImage} />
          ) : (
            <Ionicons name="person-circle" size={40} color="#4a7c8c" />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.subtitle}>Hello, {user.displayName || 'User'}!</Text>
        <Text style={styles.description}>
          Choose a difficulty level to begin your yoga practice.
        </Text>

        <View style={styles.difficultyContainer}>
          <TouchableOpacity
            style={styles.difficultyCard}
            onPress={() => handleDifficultySelect('beginner')}
          >
            <View style={[styles.difficultyBadge, styles.beginnerBadge]}>
              <Ionicons name="sunny" size={32} color="#fff" />
            </View>
            <Text style={styles.difficultyTitle}>Beginner</Text>
            <Text style={styles.difficultyDescription}>Start your journey</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.difficultyCard}
            onPress={() => handleDifficultySelect('intermediate')}
          >
            <View style={[styles.difficultyBadge, styles.intermediateBadge]}>
              <Ionicons name="fitness" size={32} color="#fff" />
            </View>
            <Text style={styles.difficultyTitle}>Intermediate</Text>
            <Text style={styles.difficultyDescription}>Level up</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.difficultyCard}
            onPress={() => handleDifficultySelect('advanced')}
          >
            <View style={[styles.difficultyBadge, styles.advancedBadge]}>
              <Ionicons name="flame" size={32} color="#fff" />
            </View>
            <Text style={styles.difficultyTitle}>Advanced</Text>
            <Text style={styles.difficultyDescription}>Master the poses</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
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
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: '#000',
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  profileButton: {
    padding: 8,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 30,
  },
  difficultyContainer: {
    marginBottom: 30,
  },
  difficultyCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  difficultyBadge: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  beginnerBadge: {
    backgroundColor: '#FFD700',
  },
  intermediateBadge: {
    backgroundColor: '#FF8C00',
  },
  advancedBadge: {
    backgroundColor: '#FF4500',
  },
  difficultyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  difficultyDescription: {
    fontSize: 12,
    color: '#888',
  },
  logoutButton: {
    backgroundColor: '#b71c1c',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
