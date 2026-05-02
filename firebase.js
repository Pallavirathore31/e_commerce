// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDt2SuSPqCq7Mb9lxy95d5BRkWObWK6gLg",
  authDomain: "lanamai.firebaseapp.com",
  projectId: "lanamai",
  storageBucket: "lanamai.firebasestorage.app",
  messagingSenderId: "608360664143",
  appId: "1:608360664143:web:6e887891fe4ab224552e3a",
  measurementId: "G-TT8J32J1MZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);