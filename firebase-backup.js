import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {
  doc, getDocFromServer, getFirestore, onSnapshot, runTransaction, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyDgl89QRiGSqJovWqYi6oA0LKfVMssmKEQ",
  authDomain: "planner-27.firebaseapp.com",
  projectId: "planner-27",
  storageBucket: "planner-27.firebasestorage.app",
  messagingSenderId: "801700944372",
  appId: "1:801700944372:web:9f96b34934ecb70b74c1a1",
});
const auth = getAuth(app);
const db = getFirestore(app);

export const watchAccount = (callback) => onAuthStateChanged(auth, callback);
export const connectAccount = () => signInWithPopup(auth, new GoogleAuthProvider());
export const disconnectAccount = () => signOut(auth);

// Firebase user IDs are identifiers. Firestore rules enforce access to the shared planner.
export function plannerId(account) {
  return account.uid === "t4Vdf1fD12UH8FXO52K4wufIDLG3"
    ? "E15EpVennjPaW7Emq5WDeI4EMH03"
    : account.uid;
}

function backupDocument() {
  if (!auth.currentUser) throw new Error("Sign in first.");
  return doc(db, "plannerBackups", plannerId(auth.currentUser));
}

export function watchBackup(onChange, onError) {
  return onSnapshot(backupDocument(), { includeMetadataChanges: true }, (snapshot) => {
    if (!snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites) onChange();
  }, onError);
}

export async function uploadBackup(payload, expected) {
  const ref = backupDocument();
  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref);
    const current = snapshot.exists() ? snapshot.data().payload : null;
    if (current !== expected) return false;
    transaction.set(ref, { payload, updatedAt: serverTimestamp() });
    return true;
  });
}

export async function downloadBackup() {
  const snapshot = await getDocFromServer(backupDocument());
  return snapshot.exists() ? snapshot.data().payload : null;
}
