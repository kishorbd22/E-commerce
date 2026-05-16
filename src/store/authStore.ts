import { create } from 'zustand';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth } from '../firebase';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  initialized: boolean;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,
  initialized: false,

  signup: async (email, password, displayName) => {
    set({ loading: true, error: null });
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName });
      set({ user: credential.user, loading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Signup failed';
      set({ loading: false, error: formatFirebaseError(message) });
      throw err;
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      set({ user: credential.user, loading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed';
      set({ loading: false, error: formatFirebaseError(message) });
      throw err;
    }
  },

  logout: async () => {
    set({ loading: true, error: null });
    try {
      await signOut(auth);
      set({ user: null, loading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Logout failed';
      set({ loading: false, error: formatFirebaseError(message) });
    }
  },

  clearError: () => set({ error: null }),
}));

// Listen to Firebase auth state changes and keep Zustand in sync
try {
  onAuthStateChanged(auth, (user) => {
    useAuthStore.setState({ user, initialized: true, loading: false });
  });
} catch {
  // Firebase not configured — mark as initialized so the app doesn't hang
  useAuthStore.setState({ initialized: true, loading: false });
}

// Fallback: if onAuthStateChanged never fires (e.g. no network / bad config),
// ensure the app becomes usable after a short timeout
setTimeout(() => {
  if (!useAuthStore.getState().initialized) {
    useAuthStore.setState({ initialized: true, loading: false });
  }
}, 3000);

function formatFirebaseError(message: string): string {
  if (message.includes('email-already-in-use')) return 'This email is already registered.';
  if (message.includes('invalid-email')) return 'Please enter a valid email address.';
  if (message.includes('weak-password')) return 'Password should be at least 6 characters.';
  if (message.includes('user-not-found')) return 'No account found with this email.';
  if (message.includes('wrong-password') || message.includes('invalid-credential'))
    return 'Incorrect email or password.';
  if (message.includes('too-many-requests')) return 'Too many attempts. Please try again later.';
  return message;
}
