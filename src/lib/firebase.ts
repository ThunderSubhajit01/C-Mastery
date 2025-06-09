
import { initializeApp, getApps, deleteApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, GoogleAuthProvider, FacebookAuthProvider, signInAnonymously as firebaseSignInAnonymously, signOut as firebaseSignOut, onAuthStateChanged, type User } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

export const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

interface FirebaseServices {
  app: import('firebase/app').FirebaseApp | null;
  auth: import('firebase/auth').Auth | null;
  firestore: import('firebase/firestore').Firestore | null;
  storage: import('firebase/storage').Storage | null;
  googleAuthProvider: GoogleAuthProvider | null;
  facebookAuthProvider: FacebookAuthProvider | null;
  initializationError: string | null;
}

export function getFirebaseServices(customConfig?: FirebaseOptions): FirebaseServices {
  const effectiveConfig = customConfig || firebaseConfig;

  if (!effectiveConfig.apiKey) {
    const errorMsg = 'CRITICAL: Firebase API Key is missing. Firebase features will be disabled. Ensure NEXT_PUBLIC_FIREBASE_API_KEY is set in .env.local and the server is restarted, or provide a custom configuration.';
    console.error(errorMsg);
    return {
      app: null,
      auth: null,
      firestore: null,
      storage: null,
      googleAuthProvider: null,
      facebookAuthProvider: null,
      initializationError: errorMsg,
    };
  }

  let app;
  const existingApps = getApps();
  if (existingApps.length) {
    // If a custom config is provided and different, delete the default app to reinitialize
    if (customConfig && JSON.stringify(existingApps[0].options) !== JSON.stringify(customConfig)) {
      try {
        deleteApp(existingApps[0]);
        app = initializeApp(effectiveConfig);
      } catch (e: any) {
         console.error("Error re-initializing Firebase app with custom config:", e);
         return {
            app: null, auth: null, firestore: null, storage: null,
            googleAuthProvider: null, facebookAuthProvider: null,
            initializationError: "Failed to re-initialize Firebase app: " + e.message
         };
      }
    } else {
      app = existingApps[0]; // Use existing app if config is the same or no custom config
    }
  } else {
    try {
      app = initializeApp(effectiveConfig);
    } catch (e: any) {
      console.error("Error initializing Firebase app:", e);
      return {
        app: null, auth: null, firestore: null, storage: null,
        googleAuthProvider: null, facebookAuthProvider: null,
        initializationError: "Failed to initialize Firebase app: " + e.message
      };
    }
  }

  const auth = getAuth(app);
  const firestore = getFirestore(app);
  const storage = getStorage(app);
  const googleAuthProvider = new GoogleAuthProvider();
  const facebookAuthProvider = new FacebookAuthProvider();

  return {
    app,
    auth,
    firestore,
    storage,
    googleAuthProvider,
    facebookAuthProvider,
    initializationError: null,
  };
}

// Export a default set of services, which might be null if config is missing
const defaultServices = getFirebaseServices();
export const app = defaultServices.app;
export const auth = defaultServices.auth;
export const firestore = defaultServices.firestore;
export const storage = defaultServices.storage;
export const googleAuthProvider = defaultServices.googleAuthProvider;
export const facebookAuthProvider = defaultServices.facebookAuthProvider;
export const firebaseInitializationError = defaultServices.initializationError;

// Re-export auth utilities for convenience
export { firebaseSignInAnonymously, firebaseSignOut, onAuthStateChanged, type User };
