import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, addDoc, collection } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const formatFirebaseError = (error) => error.code.split("/")[1].split("-").join(" ");

const signUp = async (name, email, pwd) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, pwd);
    const user = res.user;
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email
    });
    toast.success("Registrazione effettuata!");
    console.log("Utente registrato:", user.uid);
  } catch (error) {
    console.error(error);
    toast.error(formatFirebaseError(error));
  }
};

const login = async (email, pwd) => {
  try {
    await signInWithEmailAndPassword(auth, email, pwd);
    toast.success("Login effettuato!");
    console.log("Login effettuato!");
  } catch (error) {
    console.error(error);
    toast.error(formatFirebaseError(error));
  }
};

const logout = async () => {
  try {
    await signOut(auth);
    toast.success("Logout effettuato!");
    console.log("Logout effettuato!");
  } catch (error) {
    console.error(error);
    toast.error("Errore nel logout");
  }
};

export { auth, db, login, signUp, logout };
