// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1VipEjIX2KDK3uvHeI9jyHUv7bCpguU0",
  authDomain: "interview-kit-login.firebaseapp.com",
  projectId: "interview-kit-login",
  storageBucket: "interview-kit-login.firebasestorage.app",
  messagingSenderId: "341618755192",
  appId: "1:341618755192:web:0200fb6a09015b1d39cf8d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;