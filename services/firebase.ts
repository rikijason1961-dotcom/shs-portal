
import { initializeApp } from 'firebase/app';
import { 
  initializeFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager,
  setLogLevel
} from 'firebase/firestore';

// Silence Firebase SDK internal logging to prevent console clutter from missing database
setLogLevel('silent');
import { getStorage } from 'firebase/storage';
import { getAuth, signInAnonymously } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyB7nEzi-R268bb5kNwrFYHqusT_gESTe4k",
  authDomain: "shs-portal-6c746.firebaseapp.com",
  databaseURL: "https://shs-portal-6c746-default-rtdb.firebaseio.com",
  projectId: "shs-portal-6c746",
  storageBucket: "shs-portal-6c746.firebasestorage.app",
  messagingSenderId: "715295633269",
  appId: "1:715295633269:web:99e83af2767629cc94ad3c",
  measurementId: "G-1WGZ2Q4S6G"
};

// Global Firebase App Instance
const app = initializeApp(firebaseConfig);

// Initialize Auth and Sign In Anonymously to satisfy security rules
export const auth = getAuth(app);
signInAnonymously(auth).catch(err => {
  console.warn("Firebase Anonymous Auth failed. Cloud sync may be limited.", err);
});

/**
 * PRODUCTION NETWORK HARDENING
 */
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

// Initialize Storage
export const storage = getStorage(app);

// Flag used by DataService to enable cloud features
export const FIREBASE_READY = true;
