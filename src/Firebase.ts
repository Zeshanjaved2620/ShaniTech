import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDcTE107wwmPEU4tiwuQ1QoIhnl3ZFgcPg",
  authDomain: "zeshan-tech.firebaseapp.com",
  projectId: "zeshan-tech",
  storageBucket: "zeshan-tech.firebasestorage.app",
  messagingSenderId: "55038482344",
  appId: "1:55038482344:web:0ec5cabcb60321d745ef9d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();