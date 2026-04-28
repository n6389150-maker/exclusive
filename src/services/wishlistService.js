import { arrayRemove, arrayUnion, doc, onSnapshot, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

export async function addToWishlist(userId, productId) {
  if (!userId || !productId) return;
  const wishlistRef = doc(db, "wishlists", userId);
  await setDoc(
    wishlistRef,
    {
      productIds: arrayUnion(productId),
    },
    { merge: true }
  );
}

export async function removeFromWishlist(userId, productId) {
  if (!userId || !productId) return;
  const wishlistRef = doc(db, "wishlists", userId);
  await updateDoc(wishlistRef, {
    productIds: arrayRemove(productId),
  });
}

export async function clearWishlist(userId) {
  if (!userId) return;
  const wishlistRef = doc(db, "wishlists", userId);
  await setDoc(wishlistRef, { productIds: [] }, { merge: true });
}

export function getWishlistCount(userId, callback) {
  if (!userId) {
    callback(0);
    return () => {};
  }
  const wishlistRef = doc(db, "wishlists", userId);
  return onSnapshot(wishlistRef, (snapshot) => {
    const ids = snapshot.exists() ? snapshot.data()?.productIds ?? [] : [];
    callback(ids.length);
  });
}

export function getWishlistItems(userId, callback) {
  if (!userId) {
    callback([]);
    return () => {};
  }
  const wishlistRef = doc(db, "wishlists", userId);
  return onSnapshot(wishlistRef, (snapshot) => {
    const ids = snapshot.exists() ? snapshot.data()?.productIds ?? [] : [];
    callback(ids);
  });
}


