import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserData {
  email: string | null;
  uid: string | null;
  displayName: string | null;
  photoUrl: string | null;
}

interface UserContextType {
  user: UserData;
  setUser: (user: UserData) => void;
  loadUser: () => Promise<void>;
  clearUser: () => Promise<void>;
  isLoading: boolean;
  isLoggedIn: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUserState] = useState<UserData>({
    email: null,
    uid: null,
    displayName: null,
    photoUrl: null,
  });

  const [isLoading, setIsLoading] = useState(true);

  const loadUser = async () => {
    try {
      setIsLoading(true);
      const [email, uid, displayName, photoUrl] = await Promise.all([
        AsyncStorage.getItem('email'),
        AsyncStorage.getItem('uid'),
        AsyncStorage.getItem('displayName'),
        AsyncStorage.getItem('photoUrl'),
      ]);

      setUserState({
        email,
        uid,
        displayName,
        photoUrl,
      });
    } catch (error) {
      console.error('Failed to load user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setUser = async (userData: UserData) => {
    try {
      await Promise.all([
        userData.email ? AsyncStorage.setItem('email', userData.email) : AsyncStorage.removeItem('email'),
        userData.uid ? AsyncStorage.setItem('uid', userData.uid) : AsyncStorage.removeItem('uid'),
        userData.displayName ? AsyncStorage.setItem('displayName', userData.displayName) : AsyncStorage.removeItem('displayName'),
        userData.photoUrl ? AsyncStorage.setItem('photoUrl', userData.photoUrl) : AsyncStorage.removeItem('photoUrl'),
      ]);

      setUserState(userData);
    } catch (error) {
      console.error('Failed to set user data:', error);
    }
  };

  const clearUser = async () => {
    try {
      await AsyncStorage.multiRemove(['email', 'uid', 'displayName', 'photoUrl']);
      setUserState({
        email: null,
        uid: null,
        displayName: null,
        photoUrl: null,
      });
    } catch (error) {
      console.error('Failed to clear user data:', error);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const isLoggedIn = !!(user.email && user.uid);

  return (
    <UserContext.Provider value={{ user, setUser, loadUser, clearUser, isLoading, isLoggedIn }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
