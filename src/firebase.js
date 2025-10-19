// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMDvbN8qbEkTZcRctYyPW4HWvy_XUVwxM",
  authDomain: "crud-firebase-392f6.firebaseapp.com",
  projectId: "crud-firebase-392f6",
  storageBucket: "crud-firebase-392f6.firebasestorage.app",
  messagingSenderId: "88262252535",
  appId: "1:88262252535:web:b95efe729cd700db3900f2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
