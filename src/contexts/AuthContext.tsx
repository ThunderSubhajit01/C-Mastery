
'use client';

import type { FirebaseOptions } from 'firebase/app';
import type { User, AuthProvider, Auth, FacebookAuthProvider as FirebaseFacebookAuthProvider, GoogleAuthProvider as FirebaseGoogleAuthProvider } from 'firebase/auth';
import { signInWithPopup, signInAnonymously as firebaseSignInAnonymously, signOut as firebaseSignOut, onAuthStateChanged } from 'firebase/auth';
import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getFirebaseServices } from '@/lib/firebase'; // Import the new function
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signInWithFacebook: () => Promise<void>;
  signInAsGuest: () => Promise<void>;
  signOut: () => Promise<void>;
  reinitializeFirebase: (newConfig: FirebaseOptions) => void;
  isFirebaseInitialized: boolean;
  authInstance: Auth | null;
  googleProviderInstance: FirebaseGoogleAuthProvider | null;
  facebookProviderInstance: FirebaseFacebookAuthProvider | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const [authInstance, setAuthInstance] = useState<Auth | null>(null);
  const [googleProviderInstance, setGoogleProviderInstance] = useState<FirebaseGoogleAuthProvider | null>(null);
  const [facebookProviderInstance, setFacebookProviderInstance] = useState<FirebaseFacebookAuthProvider | null>(null);
  const [isFirebaseInitialized, setIsFirebaseInitialized] = useState(false);

  const initialize = useCallback((config?: FirebaseOptions) => {
    setLoading(true);
    setError(null);
    const { auth, googleAuthProvider, facebookAuthProvider, initializationError } = getFirebaseServices(config);

    setAuthInstance(auth);
    setGoogleProviderInstance(googleAuthProvider);
    setFacebookProviderInstance(facebookAuthProvider);

    if (initializationError || !auth) {
      setError(initializationError || 'Firebase Auth service is not available.');
      console.warn("AuthContext: Firebase initialization failed or Auth service unavailable.", initializationError);
      setIsFirebaseInitialized(false);
      setCurrentUser(null);
      setLoading(false);
      return;
    }
    setIsFirebaseInitialized(true);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    }, (err) => {
      console.error("Auth state change error:", err);
      setError(err.message);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    try {
      const savedConfigString = localStorage.getItem('firebaseCustomConfig');
      if (savedConfigString) {
        const savedConfig = JSON.parse(savedConfigString);
        unsubscribe = initialize(savedConfig);
      } else {
        unsubscribe = initialize();
      }
    } catch (e: any) {
      console.error("Error during initial Firebase setup in AuthContext:", e);
      setError("Failed to initialize Firebase: " + e.message);
      setIsFirebaseInitialized(false);
      setLoading(false);
    }
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [initialize]);

  const reinitializeFirebase = (newConfig: FirebaseOptions) => {
    localStorage.setItem('firebaseCustomConfig', JSON.stringify(newConfig));
    initialize(newConfig);
  };

  const handleSignIn = async (provider: AuthProvider) => {
    if (!authInstance) {
      setError('Firebase Auth is not initialized.');
      toast({ title: 'Sign-in Error', description: 'Authentication service is not available.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(authInstance, provider);
      toast({ title: 'Signed In', description: 'Successfully signed in.' });
    } catch (e: any) {
      console.error('Sign-in error:', e);
      setError(e.message);
      toast({ title: 'Sign-in Failed', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    if (!googleProviderInstance) {
       setError('Google Auth Provider is not initialized.');
       toast({ title: 'Sign-in Error', description: 'Google sign-in is not available.', variant: 'destructive' });
       return;
    }
    await handleSignIn(googleProviderInstance);
  };

  const signInWithFacebook = async () => {
    if (!facebookProviderInstance) {
       setError('Facebook Auth Provider is not initialized.');
       toast({ title: 'Sign-in Error', description: 'Facebook sign-in is not available.', variant: 'destructive' });
       return;
    }
    await handleSignIn(facebookProviderInstance);
  };

  const signInAsGuest = async () => {
    if (!authInstance) {
      setError('Firebase Auth is not initialized.');
      toast({ title: 'Sign-in Error', description: 'Guest sign-in is not available.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await firebaseSignInAnonymously(authInstance);
      toast({ title: 'Signed In as Guest', description: 'You are now browsing as a guest.' });
    } catch (e: any) {
      console.error('Anonymous sign-in error:', e);
      setError(e.message);
      toast({ title: 'Guest Sign-in Failed', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    if (!authInstance) {
      setError('Firebase Auth is not initialized.');
      toast({ title: 'Sign-out Error', description: 'Authentication service is not available.', variant: 'destructive' });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await firebaseSignOut(authInstance);
      setCurrentUser(null);
      toast({ title: 'Signed Out', description: 'Successfully signed out.' });
    } catch (e: any)      console.error('Sign-out error:', e);
      setError(e.message);
      toast({ title: 'Sign-out Failed', description: e.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      loading,
      error,
      signInWithGoogle,
      signInWithFacebook,
      signInAsGuest,
      signOut,
      reinitializeFirebase,
      isFirebaseInitialized,
      authInstance,
      googleProviderInstance,
      facebookProviderInstance
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
