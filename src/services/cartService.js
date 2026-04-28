import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase";

const normalizeProductId = (product) => {
  return (
    product?.id ||
    product?.productId ||
    product?.title ||
    product?.name ||
    product?.slug ||
    null
  );
};

const buildCartItem = (product, quantity = 1) => {
  const productId = normalizeProductId(product);
  if (!productId) {
    throw new Error("Cart product must contain an id, title, or name.");
  }

  return {
    productId,
    quantity,
    title: product?.title || product?.name || productId,
    image: product?.image || product?.imageUrl || product?.imgUrl || product?.imageURL || "",
    price: typeof product?.price === "number" ? product.price : Number(product?.price) || 0,
    oldPrice: typeof product?.oldPrice === "number" ? product.oldPrice : Number(product?.oldPrice) || null,
    discount: product?.discount || null,
  };
};

export async function addToCart(userId, product) {
  if (!userId || !product) return;
  const cartRef = doc(db, "carts", userId);
  const cartSnapshot = await getDoc(cartRef);
  const currentItems = cartSnapshot.exists() ? cartSnapshot.data()?.items ?? [] : [];
  const productId = normalizeProductId(product);
  const existingItem = currentItems.find((item) => item.productId === productId);

  const updatedItems = existingItem
    ? currentItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1, ...buildCartItem(product, item.quantity + 1) }
          : item
      )
    : [...currentItems, buildCartItem(product, 1)];

  await setDoc(cartRef, { items: updatedItems }, { merge: true });
}

export async function removeFromCart(userId, productId) {
  if (!userId || !productId) return;
  const cartRef = doc(db, "carts", userId);
  const cartSnapshot = await getDoc(cartRef);
  if (!cartSnapshot.exists()) return;

  const currentItems = cartSnapshot.data()?.items ?? [];
  const updatedItems = currentItems.filter((item) => item.productId !== productId);
  await setDoc(cartRef, { items: updatedItems }, { merge: true });
}

export async function updateCartQty(userId, productId, newQty) {
  if (!userId || !productId) return;
  const cartRef = doc(db, "carts", userId);
  const cartSnapshot = await getDoc(cartRef);
  if (!cartSnapshot.exists()) return;

  const currentItems = cartSnapshot.data()?.items ?? [];
  const updatedItems = currentItems
    .map((item) =>
      item.productId === productId
        ? { ...item, quantity: newQty, ...buildCartItem(item, newQty) }
        : item
    )
    .filter((item) => item.quantity > 0);

  await setDoc(cartRef, { items: updatedItems }, { merge: true });
}

export function getCartCount(userId, callback) {
  if (!userId) {
    callback(0);
    return () => {};
  }

  const cartRef = doc(db, "carts", userId);
  return onSnapshot(cartRef, (snapshot) => {
    const items = snapshot.exists() ? snapshot.data()?.items ?? [] : [];
    callback(items.reduce((acc, item) => acc + (item.quantity || 0), 0));
  });
}

export function getCartItems(userId, callback) {
  if (!userId) {
    callback([]);
    return () => {};
  }

  const cartRef = doc(db, "carts", userId);
  return onSnapshot(cartRef, (snapshot) => {
    const items = snapshot.exists() ? snapshot.data()?.items ?? [] : [];
    callback(items);
  });
}

export async function clearCart(userId) {
  if (!userId) return;
  const cartRef = doc(db, "carts", userId);
  await setDoc(cartRef, { items: [] }, { merge: true });
}


