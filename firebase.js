import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBbjWZygGgV2VJWzuGDFQ5Sjr9TqkOT108",
  authDomain: "fir-authentication-5f6f2.firebaseapp.com",
  projectId: "fir-authentication-5f6f2",
  storageBucket: "fir-authentication-5f6f2.firebasestorage.app",
  messagingSenderId: "217960892157",
  appId: "1:217960892157:web:69e43d92e8439a75dee094"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)