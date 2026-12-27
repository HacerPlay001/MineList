
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyAGp72aS-ufiNGb01HoDKu8A7feT6xfvIE",
  authDomain: "minelist-a0cd0.firebaseapp.com",
  projectId: "minelist-a0cd0",
  storageBucket: "minelist-a0cd0.firebasestorage.app",
  messagingSenderId: "30288435934",
  appId: "1:30288435934:web:ce0c5bd987586c0725404f",
  measurementId: "G-HKLB44KTR2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);