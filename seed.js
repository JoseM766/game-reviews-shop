// Script de una sola vez para cargar el catálogo mock en Firestore.
// Se ejecuta desde la terminal (no forma parte de la app en el navegador).
//
// Uso:
//   node seed.js

import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc } from "firebase/firestore";
import { mockGames } from "./src/data/mockGames.js";

const firebaseConfig = {
  apiKey: "AIzaSyAqfERPZkGHYtTvH_dnx_Uviveuy_xQty0",
  authDomain: "game-reviews-ecommerce.firebaseapp.com",
  projectId: "game-reviews-ecommerce",
  storageBucket: "game-reviews-ecommerce.firebasestorage.app",
  messagingSenderId: "8206670271",
  appId: "1:8206670271:web:a7443b0231a75e4986e90a"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const seed = async () => {
  console.log(`Subiendo ${mockGames.length} juegos a la colección "games"...`);

  for (const game of mockGames) {
    const { id, ...gameData } = game;
    await setDoc(doc(collection(db, "games"), id), gameData);
    console.log(`✔ ${game.title}`);
  }

  console.log("Listo. Todos los juegos fueron cargados en Firestore.");
  process.exit(0);
};

seed().catch((err) => {
  console.error("Error al cargar los juegos:", err);
  process.exit(1);
});