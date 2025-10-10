// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAYpwTT3B0nWJPpdIbk0ryLWSZxeeKmoBk",
  authDomain: "gym-training-8476b.firebaseapp.com",
  projectId: "gym-training-8476b",
  storageBucket: "gym-training-8476b.firebasestorage.app",
  messagingSenderId: "974005032341",
  appId: "1:974005032341:web:5c236d2c24fa79270f929c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
