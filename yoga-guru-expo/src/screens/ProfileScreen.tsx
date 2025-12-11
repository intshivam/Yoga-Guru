import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  StatusBar,
  Animated,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { CircularProgress } from 'react-native-circular-progress';
import * as ImagePicker from 'expo-image-picker';

interface ProfileScreenProps {
  navigation: StackNavigationProp<any, 'Profile'>;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const [editMode, setEditMode] = useState(false);
  const [displayName, setDisplayName] = useState('Yoga Master');
  const [displayNameEditing, setDisplayNameEditing] = useState('Yoga Master');
  const [photoUrl, setPhotoUrl] = useState('');
  const [levelProgress] = useState(new Animated.Value(70)); // 70% progress for level 40
  const [streak] = useState(30);
  const [level] = useState(40);
  
  const [titleScale] = useState(new Animated.Value(1));
  const [titleOpacity] = useState(new Animated.Value(1));

  const _getImage = async () => {
    try {
      const result = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (result.granted === false) {
        Alert.alert('Permission Required', 'Please allow access to your photo library to update your profile picture.');
        return;
      }

      const pickerResult = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!pickerResult.canceled) {
        const selectedAsset = pickerResult.assets[0];
        setPhotoUrl(selectedAsset.uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const _onEdit = () => {
    if (editMode) {
      // Save changes
      setDisplayName(displayNameEditing);
      setEditMode(false);
    } else {
      // Enter edit mode
      setEditMode(true);
    }
  };

  const _onConfirmUpdate = async () => {
    try {
      // Here you would normally update the user profile via your auth service
      setDisplayName(displayNameEditing);
      setEditMode(false);
      
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  const ProfileAvatar = () => (
    <View style={styles.avatarContainer}>
      <View style={styles.avatarBorder}>
        <TouchableOpacity
          onPress={editMode ? _getImage : undefined}
          disabled={!editMode}
          style={styles.avatarTouchable}
        >
          <Image
            source={{
              uri: photoUrl || 'assets/images/profile-image.png'
            }}
            style={styles.avatar}
          />
          {editMode && (
            <View style={styles.editOverlay}>
              <Text style={styles.editIcon}>✏️</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );

  const DisplayNameWidget = () => (
    <View style={styles.displayNameContainer}>
      {editMode ? (
        <TextInput
          style={styles.displayNameInput}
          value={displayNameEditing}
          onChangeText={setDisplayNameEditing}
          placeholder="Enter display name"
          placeholderTextColor="#666666"
          textAlign="center"
          autoFocus={editMode}
          maxLength={30}
        />
      ) : (
        <Text style={styles.displayName}>{displayName}</Text>
      )}
    </View>
  );

  const LevelIndicator = () => (
    <View style={styles.levelContainer}>
      <CircularProgress
        size={120}
        width={13}
        fill={70}
        tintColor="#3F51B5"
        backgroundColor="#555555"
        rotation={0}
        lineCap="round"
        children={
          <View style={styles.levelContent}>
            <Text style={styles.levelLabel}>Level</Text>
            <Text style={styles.levelValue}>{level}</Text>
          </View>
        }
      />
    </View>
  );

  const StreakWidget = () => (
    <View style={styles.streakContainer}>
      <Text style={styles.streakLabel}>Streak: </Text>
      <Text style={styles.streakValue}>{streak}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {editMode ? 'Update Profile' : 'Profile'}
        </Text>
      </View>

      {/* Content */}
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          {/* Avatar - positioned absolutely over the card */}
          <ProfileAvatar />
          
          {/* Card Content */}
          <View style={styles.cardContent}>
            {/* Display Name */}
            <DisplayNameWidget />

            {/* Level Indicator */}
            <LevelIndicator />

            {/* Streak */}
            <StreakWidget />

            {/* Divider */}
            <View style={styles.divider} />

            {/* Bottom Options */}
            <View style={styles.bottomOptions}>
              {/* Additional profile options can go here */}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={editMode ? _onConfirmUpdate : _onEdit}
      >
        <Text style={styles.fabIcon}>
          {editMode ? '✓' : '✏️'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  profileCard: {
    backgroundColor: '#37474F',
    margin: 28,
    marginTop: 80,
    borderRadius: 16,
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 28,
    minHeight: 460,
  },
  avatarContainer: {
    position: 'absolute',
    top: -60,
    alignSelf: 'center',
    zIndex: 1,
  },
  avatarBorder: {
    borderRadius: 70,
    borderWidth: 6,
    borderColor: '#B0BEC5',
    padding: 6,
    backgroundColor: '#000000',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 5,
  },
  avatarTouchable: {
    position: 'relative',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#CCCCCC',
  },
  editOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#B0BEC5',
    borderRadius: 15,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    fontSize: 10,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 20,
  },
  displayNameContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  displayName: {
    fontSize: 25,
    color: '#ffffff',
    textAlign: 'center',
  },
  displayNameInput: {
    fontSize: 25,
    color: '#ffffff',
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ffffff',
    paddingVertical: 8,
    minWidth: 200,
  },
  levelContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  levelContent: {
    alignItems: 'center',
  },
  levelLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  levelValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  streakContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  streakLabel: {
    fontSize: 20,
    color: '#ffffff',
  },
  streakValue: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#607D8B',
    marginHorizontal: 24,
    marginVertical: 16,
  },
  bottomOptions: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    left: '50%',
    marginLeft: -28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#B0BEC5',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabIcon: {
    fontSize: 24,
    color: '#37474F',
    fontWeight: 'bold',
  },
});

export default ProfileScreen;