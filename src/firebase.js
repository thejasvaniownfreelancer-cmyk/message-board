// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage"; // ✅ add this line


// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDkJJ7Pk2rYnve4JZkDpoPv95ikagfMdOA",
  authDomain: "message-board-dec78.firebaseapp.com",
  projectId: "message-board-dec78",
  storageBucket: "message-board-dec78.appspot.com",
  messagingSenderId: "194526232529",
  appId: "1:194526232529:web:d77a735fb0df49de62eaf0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore, Auth, Storage
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app); // ✅ initialize storage

// Export all for use
export { db, auth, storage };
