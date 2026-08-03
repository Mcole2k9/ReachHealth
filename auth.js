import { auth, db } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const errorBox = document.getElementById("error");

// ------------------------
// Switch Tabs
// ------------------------

loginTab.addEventListener("click", () => {

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginForm.reset();
    signupForm.reset();

    errorBox.textContent = "";
    errorBox.style.color = "#ff7c7c";

});

signupTab.addEventListener("click", () => {

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    loginForm.reset();
    signupForm.reset();

    errorBox.textContent = "";
    errorBox.style.color = "#ff7c7c";

});

// ------------------------
// LOGIN
// ------------------------

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        loginForm.reset();

        errorBox.style.color = "#74e1cf";
        errorBox.textContent = "Welcome back! Redirecting...";

        setTimeout(() => {

            window.location.href = "My_health_app.html";

        }, 1000);

    }
    catch (error) {

        errorBox.style.color = "#ff7c7c";

        switch (error.code) {

            case "auth/invalid-email":
                errorBox.textContent = "Please enter a valid email address.";
                break;

            case "auth/invalid-credential":
                errorBox.textContent = "Incorrect email or password.";
                break;

            case "auth/user-not-found":
                errorBox.textContent = "No account exists with that email.";
                break;

            case "auth/wrong-password":
                errorBox.textContent = "Incorrect email or password.";
                break;

            case "auth/too-many-requests":
                errorBox.textContent = "Too many login attempts. Please try again later.";
                break;

            default:
                errorBox.textContent = "Unable to log in. Please try again.";

        }

        console.error(error);

    }

});

// ------------------------
// SIGN UP
// ------------------------

signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    try {

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        await setDoc(
            doc(db, "users", user.uid),
            {

                firstName: firstName,
                lastName: lastName,
                email: email,

                weight: 177.6,
                calories: 1740,
                steps: 8430,

                createdAt: new Date()

            }
        );

        signupForm.reset();

        errorBox.style.color = "#74e1cf";
        errorBox.textContent = "🎉 Account created successfully! Redirecting...";

        setTimeout(() => {

            window.location.href = "My_health_app.html";

        }, 1000);

    }
    catch (error) {

        errorBox.style.color = "#ff7c7c";

        switch (error.code) {

            case "auth/email-already-in-use":
                errorBox.textContent = "An account with this email already exists.";
                break;

            case "auth/invalid-email":
                errorBox.textContent = "Please enter a valid email address.";
                break;

            case "auth/weak-password":
                errorBox.textContent = "Password must be at least 6 characters long.";
                break;

            case "auth/missing-password":
                errorBox.textContent = "Please enter a password.";
                break;

            default:
                errorBox.textContent = "Unable to create your account. Please try again.";

        }

        console.error(error);

    }

});