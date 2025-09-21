// Firebase configuration and initialization
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// TODO: Replace with your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyBXcMSuLsdOuwhVOEEAJNjInOeekOjOca4",
  authDomain: "kerala-worker-care-main-e67b9.firebaseapp.com",
  projectId: "kerala-worker-care-main-e67b9",
  storageBucket: "kerala-worker-care-main-e67b9.firebasestorage.app",
  messagingSenderId: "461491647737",
  appId: "1:461491647737:web:88bce1c1629f7a2069de28",
  measurementId: "G-4TQFPWN9CX"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, app };