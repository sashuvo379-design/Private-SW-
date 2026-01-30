// Firebase CDN imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBCYnza_mOyFLMQFV_qrhNPa2IgV-n4Ng",
  authDomain: "encrypted-sw-plus.firebaseapp.com",
  projectId: "encrypted-sw-plus",
  storageBucket: "encrypted-sw-plus.appspot.com",
  messagingSenderId: "673527998385",
  appId: "1:673527998385:web:f902c19269fbdd505c7f90"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// DOM elements
const messagesDiv = document.getElementById("messages");

// Send message
window.sendMessage = async function () {
  const user = document.getElementById("username").value.trim();
  const text = document.getElementById("message").value.trim();

  if (!user || !text) return;

  await addDoc(collection(db, "messages"), {
    user,
    text,
    time: Date.now()
  });

  document.getElementById("message").value = "";
};

// Listen for messages (real-time)
const q = query(collection(db, "messages"), orderBy("time"));

onSnapshot(q, (snapshot) => {
  messagesDiv.innerHTML = "";
  snapshot.forEach((doc) => {
    const msg = doc.data();
    messagesDiv.innerHTML += `<p><b>${msg.user}:</b> ${msg.text}</p>`;
  });
});