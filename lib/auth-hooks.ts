import { useCallback } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth } from './firebase';

export function useAuthActions() {
  const login = useCallback(
    async (email: string, password: string): Promise<User> => {
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result.user;
    },
    []
  );

  const signup = useCallback(
    async (email: string, password: string, displayName?: string): Promise<User> => {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      if (displayName) {
        await updateProfile(result.user, { displayName });
      }
      return result.user;
    },
    []
  );

  const logout = useCallback(async (): Promise<void> => {
    await signOut(auth);
  }, []);

  const resetPassword = useCallback(
    async (email: string): Promise<void> => {
      await sendPasswordResetEmail(auth, email);
    },
    []
  );

  const updateUserProfile = useCallback(
    async (user: User, updates: { displayName?: string; photoURL?: string }): Promise<void> => {
      await updateProfile(user, updates);
    },
    []
  );

  return {
    login,
    signup,
    logout,
    resetPassword,
    updateUserProfile,
  };
}
