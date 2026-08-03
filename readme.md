# REACH 🏃‍♂️💚

**REACH** is a modern health and wellness web application designed to help users track their fitness journey, monitor personal health data, and shop for health-related products in one place.

## Features

- 🔐 Secure user authentication with Firebase
- 👤 User account creation and login
- 📊 Personalized dashboard
- ⚖️ Health metrics tracking
  - Weight
  - Daily calories
  - Daily steps
- 🏃 Activity tracking
- 🍎 Meal planning page
- 📈 Progress tracking
- 🛍️ Health product shop
- 🛒 Shopping cart (in development)
- 💳 Stripe checkout integration (in development)
- 🚪 Secure logout
- 🔒 Protected pages using Firebase Authentication

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Firebase Authentication
- Firebase Firestore
- Firebase Storage
- Stripe Checkout (planned)

## Project Structure

```
REACH/
│
├── login.html
├── My_health_app.html
├── activity.html
├── meals.html
├── progress.html
├── products.html
├── checkout.html
├── support.html
│
├── css/
│
└── js/
    ├── firebase-config.js
    ├── auth.js
    ├── auth-guard.js
    ├── login-check.js
    ├── logout.js
    └── dashboard.js
```

## Current Progress

- ✅ Firebase Authentication
- ✅ Firestore Database
- ✅ User Login & Registration
- ✅ User Dashboard
- ✅ Authentication Guard
- ✅ Personalized User Data
- 🚧 Shopping Cart
- 🚧 Stripe Checkout
- 🚧 Order History

## Future Improvements

- Product search and filtering
- Profile settings page
- Order history
- Mobile optimization
- Workout tracking
- Meal recommendations
- Push notifications
- Health analytics

## Installation

1. Clone the repository.
2. Open the project in Visual Studio Code.
3. Run the project using Live Server.
4. Configure your Firebase project in `firebase-config.js`.
5. Enable:
   - Authentication (Email/Password)
   - Firestore Database
   - Firebase Storage
6. Start using REACH!

## Author

**Michael Coleman Jr.**

---

**REACH — Your Health, Your Pace.**