import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBuT82uFwOBzQUyPJ4BBKXo7b-j5YDOoqA",
  authDomain: "figma0.firebaseapp.com",
  projectId: "figma0",
  storageBucket: "figma0.firebasestorage.app",
  messagingSenderId: "18191757506",
  appId: "1:18191757506:web:a839c42c767b66df9f0b5b",
  measurementId: "G-Z024YDJ98D",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

export default app;


