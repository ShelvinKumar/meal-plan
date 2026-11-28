// Weekly Meal Plan settings.
// 1. Paste the firebaseConfig values from Firebase (Project settings > Your apps > Web app).
// 2. Put the email address of the admin account you created in Firebase Authentication.
// These values are safe to publish: the security rules in firestore.rules protect the data.
window.MEAL_CONFIG = {
  adminEmail: "PASTE-ADMIN-EMAIL-HERE",
  firebase: {
    apiKey: "PASTE-API-KEY-HERE",
    authDomain: "PASTE-PROJECT-ID.firebaseapp.com",
    projectId: "PASTE-PROJECT-ID",
    storageBucket: "PASTE-PROJECT-ID.appspot.com",
    messagingSenderId: "PASTE-SENDER-ID",
    appId: "PASTE-APP-ID"
  }
};
