// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "sutraosai-multiagent-platform.firebaseapp.com",
  projectId: "sutraosai-multiagent-platform",
  storageBucket: "sutraosai-multiagent-platform.firebasestorage.app",
  messagingSenderId: "993608583223",
  appId: "1:993608583223:web:febed418705ecb3a0d57b2",
  measurementId: "G-9KCJKWFK7G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
