import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, deleteUser, signOut } from "firebase/auth";
import { doc, getFirestore, setDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const configured = Object.values(firebaseConfig).every(Boolean);
const app = configured ? initializeApp(firebaseConfig) : null;

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const storage = app ? getStorage(app) : null;
export const isFirebaseConfigured = configured;

// Usernames are converted to private Firebase Auth email aliases. They are
// never displayed as email addresses and do not require a real mailbox.
function normalizeUsername(username) {
  const normalized = username.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(normalized)) {
    throw new Error("A felhasználónév 3–32 karakter legyen (ékezet nélkül).");
  }
  return normalized;
}

export async function createBookAccount({ displayName, username, password }) {
  if (!auth || !db) throw new Error("A Firebase még nincs beállítva.");
  const name = displayName.trim();
  if (name.length < 2 || name.length > 60) throw new Error("A név 2–60 karakter legyen.");
  const normalized = normalizeUsername(username);
  const credential = await createUserWithEmailAndPassword(auth, `${normalized}@csaladkonyv.app`, password);
  const uid = credential.user.uid;
  const bookId = uid;
  try {
    await Promise.all([
      setDoc(doc(db, "users", uid), {
        displayName: name,
        username: normalized,
        bookId,
        role: "author",
        createdAt: new Date().toISOString()
      }),
      setDoc(doc(db, "books", bookId), {
        ownerUid: uid,
        title: "Az én történetem",
        subtitle: "Emlékek. Élmények. Gondolatok.",
        authorName: name,
        createdAt: new Date().toISOString()
      })
    ]);
  } catch (error) {
    // Avoid leaving a signed-in account that has no provisioned book.
    try { await deleteUser(credential.user); } catch { /* cleanup may require reauthentication */ }
    throw error;
  }
  return credential;
}

// Parents enter a username; Firebase Authentication validates its private alias.
export async function signInWithUsername(username, password) {
  if (!auth) throw new Error("A Firebase még nincs beállítva.");
  const normalized = normalizeUsername(username);
  return signInWithEmailAndPassword(auth, `${normalized}@csaladkonyv.app`, password);
}

export { signOut };