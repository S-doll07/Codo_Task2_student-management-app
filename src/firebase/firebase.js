// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBcLNj7yLAL2A_FUc6v9ieB1qovvV96Sgo",
  authDomain: "studenthub-management.firebaseapp.com",
  projectId: "studenthub-management",
  storageBucket: "studenthub-management.firebasestorage.app",
  messagingSenderId: "410529505269",
  appId: "1:410529505269:web:f4ebe80f3ce9ac46188abc",
  measurementId: "G-QYM0HZ0V8V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);