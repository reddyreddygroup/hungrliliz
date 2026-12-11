// SETUP: console.firebase.google.com → your project → Project settings → Your apps → copy the config below.
// Login uses a USERNAME: "c" becomes c@hz.app. In Firebase → Authentication → Users → Add user, enter  c@hz.app  and a password (min 6 letters).
window.FIREBASE_CONFIG={apiKey:"PASTE",authDomain:"PASTE.firebaseapp.com",projectId:"PASTE",appId:"PASTE"};
window.USER_DOMAIN="hz.app";
window.ADMIN_EMAILS=["c@hz.app","h@hz.app"]; // admins who can open admin.html (add more usernames as name@hz.app)
/* FIRESTORE RULES (Firestore → Rules → paste → Publish). Use the same emails as above; "k@hz.app" is the counter login.
rules_version='2';
service cloud.firestore{match /databases/{db}/documents{
 function adm(){return request.auth!=null&&request.auth.token.email in ['c@hz.app','h@hz.app'];}
 function cnt(){return request.auth!=null&&request.auth.token.email=='k@hz.app';}
 match /days/{id}{allow read,write: if adm()||cnt();}
 match /counter/{id}{allow read,write: if adm()||cnt();}
 match /expenses/{id}{allow read,write: if adm();}
}}
*/
