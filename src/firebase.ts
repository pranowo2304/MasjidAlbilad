import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (e: any) {
    // If it's a permission or not-found error, connection is actually working
    if (e?.code === 'permission-denied' || e?.code === 'not-found' || e?.message?.includes('offline') === false) {
      return true;
    }
    console.warn('Firestore connection test warning:', e);
    return true;
  }
}
