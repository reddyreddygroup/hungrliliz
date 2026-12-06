// SETUP (5 min): console.firebase.google.com → new project → add Web app → paste its config below.
// Authentication → Sign-in method → enable Email/Password → add users: you, Hanish, and a "counter" account.
// Firestore Database → create → Rules tab → paste the RULES at the bottom (use your real emails).
window.FIREBASE_CONFIG={apiKey: "AIzaSyCp_wPAYhsID1IS3JI9MJYWWe5DY5gFOvM",
  authDomain: "hungrillz.firebaseapp.com",
  projectId: "hungrillz",
  storageBucket: "hungrillz.firebasestorage.app",
  messagingSenderId: "87088810521",
  appId: "1:87088810521:web:3ef05f414990d62131f888",
  measurementId: "G-YKC3Y56T18"};
window.ADMIN_EMAILS=["chakri@hungrillz.com","haneesh@hungrillz.com","lucky@hungrillz.com"]; // only these can open admin.html
/* RULES
rules_version='2';
service cloud.firestore{match /databases/{db}/documents{
 function adm(){return request.auth!=null&&request.auth.token.email in ['chakri@hungrillz.com','haneesh@hungrillz.com'];}
 match /orders/{id}{allow read,write: if adm()||(request.auth!=null&&request.auth.token.email=='counter@example.com');}
 match /expenses/{id}{allow read,write: if adm();}
}}
*/
