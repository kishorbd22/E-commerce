import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Valid-looking dummy values to prevent Firebase from crashing during initialization
// when environment variables are missing (e.g., before the user configures .env)
const dummyConfig = {
  apiKey: 'AIzaSyDummyKeyForDevelopmentDoNotUseInProd', // Must start with AIza
  authDomain: 'dummy-project.firebaseapp.com',
  projectId: 'dummy-project',
  storageBucket: 'dummy-project.appspot.com',
  messagingSenderId: '123456789012',
  appId: '1:123456789012:web:1234567890abcdef',
};

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || dummyConfig.apiKey,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || dummyConfig.authDomain,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || dummyConfig.projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || dummyConfig.storageBucket,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || dummyConfig.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || dummyConfig.appId,
};

let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  console.error('Failed to initialize Firebase', error);
  app = initializeApp(dummyConfig); // Safe fallback
}

export const auth = getAuth(app);

// Warn in console if real config is missing
if (!import.meta.env.VITE_FIREBASE_API_KEY) {
  console.error(
    '⚠️ Firebase is running with dummy configuration.\n' +
    'Authentication will not work until you configure your .env file.\n' +
    'Please copy values from your Firebase Console into the .env file and restart the server.'
  );
}

export default app;
