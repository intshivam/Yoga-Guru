import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  User as FirebaseUser,
} from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, storage } from './firebase';

export interface UserData {
  email: string | null;
  uid: string;
  displayName: string | null;
  photoUrl: string | null;
}

class Auth {
  async signIn(email: string, password: string): Promise<FirebaseUser> {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await this.saveUserToStorage(user);

    return user;
  }

  async signUp(
    email: string,
    password: string,
    fname: string,
    lname: string
  ): Promise<FirebaseUser> {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const displayName = `${fname} ${lname}`;
    await updateProfile(user, { displayName });

    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('User not found after registration');
    }

    await this.saveUserToStorage(currentUser);

    return currentUser;
  }

  async updateCurrentUser(
    displayName?: string,
    photoUrl?: string
  ): Promise<FirebaseUser> {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('No user is currently signed in');
    }

    const updateData: { displayName?: string; photoURL?: string } = {};
    if (displayName !== undefined) updateData.displayName = displayName;
    if (photoUrl !== undefined) updateData.photoURL = photoUrl;

    await updateProfile(currentUser, updateData);

    await this.saveUserToStorage(currentUser);

    return currentUser;
  }

  async storeProfilePhoto(uri: string): Promise<string> {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('No user is currently signed in');
    }

    const response = await fetch(uri);
    const blob = await response.blob();

    const storageRef = ref(storage, currentUser.uid);
    await uploadBytes(storageRef, blob);

    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  }

  async signOut(): Promise<void> {
    await AsyncStorage.clear();
    await firebaseSignOut(auth);
  }

  async getCurrentUser(): Promise<string | null> {
    const user = auth.currentUser;
    return user ? user.uid : null;
  }

  async getUserFromStorage(): Promise<UserData | null> {
    try {
      const email = await AsyncStorage.getItem('email');
      const uid = await AsyncStorage.getItem('uid');
      const displayName = await AsyncStorage.getItem('displayName');
      const photoUrl = await AsyncStorage.getItem('photoUrl');

      if (uid) {
        return {
          email,
          uid,
          displayName,
          photoUrl,
        };
      }
      return null;
    } catch (error) {
      console.error('Error getting user from storage:', error);
      return null;
    }
  }

  private async saveUserToStorage(user: FirebaseUser): Promise<void> {
    try {
      await AsyncStorage.setItem('email', user.email || '');
      await AsyncStorage.setItem('uid', user.uid);
      await AsyncStorage.setItem('displayName', user.displayName || '');
      await AsyncStorage.setItem('photoUrl', user.photoURL || '');
    } catch (error) {
      console.error('Error saving user to storage:', error);
    }
  }
}

export default new Auth();
