import { db, testConnection } from '../firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, getDoc } from 'firebase/firestore';

export async function checkFirestoreConnection() {
  return await testConnection();
}

export async function fetchCollection<T>(collectionName: string): Promise<T[] | null> {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    const items: T[] = [];
    querySnapshot.forEach((docSnap) => {
      items.push({ id: docSnap.id, ...docSnap.data() } as T);
    });
    return items.length > 0 ? items : null;
  } catch (e) {
    console.warn(`Error fetching ${collectionName} from Firestore, falling back to local storage:`, e);
    return null;
  }
}

export async function fetchDocument<T>(collectionName: string, docId: string): Promise<T | null> {
  try {
    const docSnap = await getDoc(doc(db, collectionName, docId));
    if (docSnap.exists()) {
      return docSnap.data() as T;
    }
    return null;
  } catch (e) {
    console.warn(`Error fetching document ${docId} from ${collectionName}:`, e);
    return null;
  }
}

export async function saveDocument<T extends { id?: string }>(collectionName: string, item: T, customId?: string): Promise<void> {
  try {
    const docId = customId || (item as any).id || 'main';
    await setDoc(doc(db, collectionName, docId), item);
  } catch (e) {
    console.warn(`Error saving to ${collectionName} in Firestore:`, e);
  }
}

export async function deleteDocument(collectionName: string, id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, collectionName, id));
  } catch (e) {
    console.warn(`Error deleting ${id} from ${collectionName} in Firestore:`, e);
  }
}
