// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth , GoogleAuthProvider} from "firebase/auth";
import {getFirestore}from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCPF7gKGT9FhC3A5XOOHLRuqSECtoWIWrc",
  authDomain: "prototypes-a9d49.firebaseapp.com",
  projectId: "prototypes-a9d49",
  storageBucket: "prototypes-a9d49.firebasestorage.app",
  messagingSenderId: "369779623138",
  appId: "1:369779623138:web:0df4d5a90152ccba090abb",
  measurementId: "G-V2QH5CBKLE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);
export const auth = getAuth(app);
export const googlePrivider = new GoogleAuthProvider();
export const firestore = getFirestore(app) 
