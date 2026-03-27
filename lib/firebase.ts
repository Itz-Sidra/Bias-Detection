import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  connectAuthEmulator,
  Auth,
} from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, Firestore } from 'firebase/firestore';
import { getStorage, connectStorageEmulator, FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let auth: Auth;
let db: Firestore;
let storage: FirebaseStorage;

function initializeFirebase() {
  const apps = getApps();
  
  if (apps.length === 0) {
    const app = initializeApp(firebaseConfig);
    
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);

    // Connect emulators in development
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
      try {
        if (window.location.hostname === 'localhost') {
          connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
          connectFirestoreEmulator(db, 'localhost', 8080);
          connectStorageEmulator(storage, 'localhost', 9199);
        }
      } catch (error) {
        // Emulators already connected
      }
    }
  } else {
    auth = getAuth(apps[0]);
    db = getFirestore(apps[0]);
    storage = getStorage(apps[0]);
  }
}

initializeFirebase();

export { auth, db, storage };
export type { Auth, Firestore, FirebaseStorage };
