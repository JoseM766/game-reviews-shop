// Capa de acceso a datos: lee el catálogo de productos desde Firestore.

import { db } from "../firebase/config";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  query,
  where,
} from "firebase/firestore";

// Trae todo el catálogo
export const getGames = async () => {
  const snapshot = await getDocs(collection(db, "games"));
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
};

// Trae los juegos de una categoría puntual
export const getGamesByCategory = async (categoryId) => {
  const q = query(collection(db, "games"), where("category", "==", categoryId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
};

// Trae un juego puntual por id
export const getGameById = async (id) => {
  const docRef = doc(db, "games", id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) {
    throw new Error("No se encontró el producto solicitado");
  }
  return { id: docSnap.id, ...docSnap.data() };
};