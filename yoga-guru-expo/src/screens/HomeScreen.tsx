import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

interface HomeScreenProps {
  navigation: CompositeNavigationProp<
    StackNavigationProp<any, 'Home'>,
    BottomTabNavigationProp<any>
  >;
}

const { width } = Dimensions.get('window');

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const displayName = 'User'; // This would come from your auth context/state
  
  const handlePoseSelect = (
    title: string,
    asanas: string[],
    color: string
  ) => {
    navigation.navigate('Poses', {
      title,
      asanas,
      color,
    });
  };

  return (
    <View style={styles.container}>
      {/* Header with Profile Avatar and Sign Out */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.profileContainer}
          onPress={() => navigation.navigate('Profile')}
        >
          <Image
            source={{ uri: 'assets/images/profile-image.png' }}
            style={styles.profileAvatar}
          />
        </TouchableOpacity>
        <Text style={styles.appTitle}>Yoga Guru</Text>
        <TouchableOpacity style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* Welcome Text */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>
          Welcome{'\n'}{displayName}
        </Text>
      </View>

      {/* Difficulty Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.difficultyButton, { backgroundColor: '#4CAF50' }]}
          onPress={() => handlePoseSelect('Beginner', 
            ['Trikonasana', 'Vrikshasana', 'Virbhadrasana', 'Bhujangasana', 'Sukhasana', 'Tadasana'],
            '#4CAF50'
          )}
        >
          <Text style={styles.buttonText}>Beginner</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.difficultyButton, { backgroundColor: '#2196F3' }]}
          onPress={() => handlePoseSelect('Intermediate',
            ['Dhanurasana', 'Padhastasana', 'Ustrasana', 'Halasana', 'Sarvangasana'],
            '#2196F3'
          )}
        >
          <Text style={styles.buttonText}>Intermediate</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.difficultyButton, { backgroundColor: '#9C27B0' }]}
          onPress={() => handlePoseSelect('Advance',
            ['Bakasana', 'Mayurasana', 'Sirsasana'],
            '#9C27B0'
          )}
        >
          <Text style={styles.buttonText}>Advance</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  profileContainer: {
    width: 30,
    height: 30,
  },
  profileAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  appTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  signOutButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  signOutText: {
    color: '#ffffff',
    fontSize: 16,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  welcomeText: {
    color: '#ffffff',
    fontSize: 26,
    textAlign: 'center',
    lineHeight: 35,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  difficultyButton: {
    width: 200,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
});

export default HomeScreen;