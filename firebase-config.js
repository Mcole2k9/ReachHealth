import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

import {
    getAuth,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

import {
    getStorage
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-storage.js";

const firebaseConfig = {

    apiKey: "AIzaSyAhc4IFCUyBhKzHp-c-zE_Ny2uIgaDHC4U",
    authDomain: "reach-app-8a1bb.firebaseapp.com",
    projectId: "reach-app-8a1bb",
    storageBucket: "reach-app-8a1bb.firebasestorage.app",
    messagingSenderId: "668508920504",
    appId: "1:668508920504:web:43e241f7e3e4548215b24d",
    measurementId: "G-7BH5EZ5YV0"

};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

console.log("✅ Firebase connected successfully!");

export {
    auth,
    db,
    storage,
    onAuthStateChanged
};