import { auth, db } from "./firebase-config.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

onAuthStateChanged(auth, async (user) => {

    if (!user) return;

    try {

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) return;

        const data = docSnap.data();

        // Dashboard

        document.getElementById("welcomeName").textContent =
            data.firstName;

        document.getElementById("weight").textContent =
            data.weight;

        document.getElementById("calories").textContent =
            data.calories.toLocaleString();

        document.getElementById("steps").textContent =
            data.steps.toLocaleString();

        // Profile Popover

        document.getElementById("profileName").textContent =
            `${data.firstName} ${data.lastName}`;

        document.getElementById("profileEmail").textContent =
            data.email;

    }

    catch (error) {

        console.error(error);

    }

});