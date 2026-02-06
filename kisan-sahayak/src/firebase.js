// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAHcYPC-QHD7WS0xZOb_BB3bESVOEYLjK8",
    authDomain: "kisan-sahayak-hack.firebaseapp.com",
    projectId: "kisan-sahayak-hack",
    storageBucket: "kisan-sahayak-hack.firebasestorage.app",
    messagingSenderId: "300540958130",
    appId: "1:300540958130:web:c8985731e519c67a75c0ab",
    measurementId: "G-5N87KVTQ8Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);