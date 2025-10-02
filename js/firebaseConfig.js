import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD4B857fXm7t6qKbaqXuYBj4rWegNfUD7k",
  authDomain: "recanto-feliz-61bee.firebaseapp.com",
  databaseURL: "https://recanto-feliz-61bee-default-rtdb.firebaseio.com",
  projectId: "recanto-feliz-61bee",
  storageBucket: "recanto-feliz-61bee.firebasestorage.app",
  messagingSenderId: "699156453511",
  appId: "1:699156453511:web:def0f98b8f5a5383264022",
  measurementId: "G-2KM2D5H9CW"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, app };