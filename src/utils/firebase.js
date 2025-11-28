// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDXTgUE4t8Rqe2qjGE94aUKpJ1jyDx_7Io",
  authDomain: "rohan-netflixgpt.firebaseapp.com",
  projectId: "rohan-netflixgpt",
  storageBucket: "rohan-netflixgpt.firebasestorage.app",
  messagingSenderId: "645524573304",
  appId: "1:645524573304:web:3ebf7dfed668e4d3beb18d",
  measurementId: "G-R53G0H9FG4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
