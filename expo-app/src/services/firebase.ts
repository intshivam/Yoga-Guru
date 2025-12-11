import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || 'AIzaSyASBEDOhc3P0phQ_QKnHoaVxVVY5I23HWo',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'yoga-guru-1.firebaseapp.com',
  projectId: process.env.FIREBASE_PROJECT_ID || 'yoga-guru-1',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'yoga-guru-1.appspot.com',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '360366205545',
  appId: process.env.FIREBASE_APP_ID || '1:360366205545:android:941f12a91974df14c790f8',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export default app;
