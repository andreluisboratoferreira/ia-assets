import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import { 
    getFirestore 
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyARTXsQ5pyiorH3uP7aX1vwkuU8yIB0yik",
  authDomain: "infinityassets-508a7.firebaseapp.com",
  projectId: "infinityassets-508a7",
  storageBucket: "infinityassets-508a7.firebasestorage.app",
  messagingSenderId: "557911195557",
  appId: "1:557911195557:web:3ca918b1c07252ad1db24c"
};


const app = initializeApp(firebaseConfig);


// conexão com o banco
export const db = getFirestore(app);


export default app;