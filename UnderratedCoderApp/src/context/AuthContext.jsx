import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../config/supabase';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Configure Google Sign-In
    GoogleSignin.configure({
      webClientId: '593051147630-ue1jo12hctrnnrnpkpjsij49alevh4gm.apps.googleusercontent.com',
      offlineAccess: true,
      forceCodeForRefreshToken: true,
    });

    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      console.log('========== GOOGLE SIGN-IN START ==========');
      console.log('Web Client ID configured:', '593051147630-ue1jo12hctrnnrnpkpjsij49alevh4gm.apps.googleusercontent.com');
      
      // Check if Google Play services are available
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      console.log('✓ Google Play Services available');
      
      // Sign in to get user info
      console.log('Calling GoogleSignin.signIn()...');
      const result = await GoogleSignin.signIn();
      console.log('✓ Sign-in completed');
      console.log('Result keys:', Object.keys(result));
      console.log('Has idToken:', !!result.idToken);
      console.log('Has serverAuthCode:', !!result.serverAuthCode);
      console.log('Has user:', !!result.user);
      
      // Try serverAuthCode if idToken is not available
      const token = result.idToken || result.serverAuthCode;
      
      if (!token) {
        console.error('❌ No idToken or serverAuthCode in response');
        console.error('Full result:', JSON.stringify(result, null, 2));
        throw new Error('No ID token received from Google. This means:\n1. Android OAuth client not created in Google Cloud Console\n2. Wrong SHA-1 fingerprint\n3. Wrong package name\n4. Credentials not propagated yet (wait 10-15 mins)');
      }

      console.log('✓ Token received, signing in to Supabase...');
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: token,
      });

      if (error) {
        console.error('❌ Supabase error:', error);
        throw error;
      }

      console.log('✓ Successfully signed in!');
      console.log('========== GOOGLE SIGN-IN SUCCESS ==========');
      return { success: true, user: data.user };
    } catch (error) {
      console.error('========== GOOGLE SIGN-IN ERROR ==========');
      console.error('Error message:', error.message);
      console.error('Error code:', error.code);
      console.error('Full error:', error);
      console.error('==========================================');
      return { success: false, error: error.message || 'Failed to sign in' };
    }
  };

  const signOut = async () => {
    try {
      // Sign out from Supabase
      await supabase.auth.signOut();
      
      // Sign out from Google
      await GoogleSignin.signOut();
      
      setUser(null);
      return { success: true };
    } catch (error) {
      console.error('Sign Out Error:', error);
      return { success: false, error: error.message };
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
