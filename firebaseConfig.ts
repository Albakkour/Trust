
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Fix: Use modular imports that are recognized by the environment's type resolution
// We ensure initializeApp and getAnalytics are correctly imported for Firebase v9+
const firebaseConfig = {
  apiKey: "AIzaSyDqT9lZ4pFNvKoBOcLaWFbkamiD1-CuqRY",
  authDomain: "companies-20f7e.firebaseapp.com",
  projectId: "companies-20f7e",
  storageBucket: "companies-20f7e.firebasestorage.app",
  messagingSenderId: "25911327594",
  appId: "1:25911327594:web:cc9b0ad80644331fff8313",
  measurementId: "G-LZD349F27D"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
