import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export async function createOrder(orderData) {
  if (!orderData) {
    throw new Error("Order data is required.");
  }

  const orderPayload = {
    billingDetails: orderData.billingDetails || {},
    items: orderData.items || [],
    totalAmount: Number(orderData.totalAmount) || 0,
    status: "Pending",
    createdAt: serverTimestamp(),
    userId: orderData.userId || null,
    paymentMethod: orderData.paymentMethod || "bank",
    couponCode: orderData.couponCode || "",
  };

  const orderRef = await addDoc(collection(db, "orders"), orderPayload);
  return { id: orderRef.id, ...orderPayload };
}


