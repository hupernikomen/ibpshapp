import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const firebaseConfig = {
  apiKey: "AIzaSyCUAl18pV9wy03w_IG0kjOJODu-K9UnoPo",
  authDomain: "ibpshapp.firebaseapp.com",
  projectId: "ibpshapp",
  storageBucket: "ibpshapp.firebasestorage.app",
  messagingSenderId: "261660801733",
  appId: "1:261660801733:web:54e8561857eea461664eac"
};

// Inicializa o Firebase apenas uma vez
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
const db = getFirestore(app);

export { app, auth, db };