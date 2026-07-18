import { db } from "../firebase/config";
import { collection, addDoc, Timestamp } from "firebase/firestore";

// Crea una orden en la colección "orders" de Firestore.
// order = { buyer: {nombre, email, telefono}, items: [...], total: number }
export const createOrder = async (order) => {
  const orderToSave = {
    buyer: order.buyer,
    items: order.items.map((item) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
    })),
    total: order.total,
    date: Timestamp.fromDate(new Date()),
  };

  const docRef = await addDoc(collection(db, "orders"), orderToSave);
  return docRef.id;
};
