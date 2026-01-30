import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyDk3vv1_Z1V9eE2lLp3fanevc0oS8B_YIk',
  authDomain: 'blog-c5c86.firebaseapp.com',
  projectId: 'blog-c5c86',
  storageBucket: 'blog-c5c86.firebasestorage.app',
  messagingSenderId: '278678914802',
  appId: '1:278678914802:web:b19415f74b1dd3c0f2326b',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

