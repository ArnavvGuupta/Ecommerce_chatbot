import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCl3EIgqmTXyEHlLjR8mE2r8tP9boaRims",
  authDomain: "chatbot-a22bf.firebaseapp.com",
  projectId: "chatbot-a22bf",
  storageBucket: "chatbot-a22bf.firebasestorage.app",
  messagingSenderId: "686195131693",
  appId: "1:686195131693:web:f84a104da06f6d0fb27fa4",
  measurementId: "G-EP8C0VPCL3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;