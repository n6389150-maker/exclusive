import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Trash2 } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { addToCart } from "../services/cartService";
import {
  clearWishlist,
  getWishlistItems,
  removeFromWishlist,
} from "../services/wishlistService";

export default function Wishlist() {
  const [user, setUser] = useState(null);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setWishlistIds([]);
      setProducts([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const unsubscribe = getWishlistItems(user.uid, async (ids) => {
      setWishlistIds(ids);

      if (ids.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }

      try {
        const docs = await Promise.all(
          ids.map(async (productId) => {
            const productSnap = await getDoc(doc(db, "products", productId));
            return productSnap.exists()
              ? { id: productSnap.id, ...(productSnap.data() ?? {}) }
              : {
                  id: productId,
                  title: productId,
                  name: productId,
                  price: 0,
                };
          })
        );

        setProducts(docs.filter(Boolean));
      } catch (err) {
        console.error(err);
        setError("Failed to load wishlist products.");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [user]);

  const productsMap = useMemo(() => {
    const map = new Map();
    for (const product of products) {
      map.set(product.id, product);
    }
    return map;
  }, [products]);

  const handleDeleteItem = async (productId) => {
    if (!user) return;
    setActionLoadingId(productId);
    setError("");
    try {
      await removeFromWishlist(user.uid, productId);
    } catch (err) {
      console.error(err);
      setError("Failed to remove item from wishlist.");
    } finally {
      setTimeout(() => setActionLoadingId(""), 500);
    }
  };

  const handleAddToCart = async (productId) => {
    if (!user) return;

    const product = productsMap.get(productId);
    if (!product) return;

    setActionLoadingId(productId);
    setError("");
    try {
      await addToCart(user.uid, {
        id: product.id,
        title: product.name || product.title || product.id,
        price: product.price ?? 0,
        oldPrice: product.oldPrice ?? null,
        image: product.image || product.imageUrl || product.imgUrl || product.imageURL || "",
      });

      await removeFromWishlist(user.uid, productId);
    } catch (err) {
      console.error(err);
      setError("Failed to move item to cart.");
    } finally {
      setTimeout(() => setActionLoadingId(""), 500);
    }
  };

  const handleMoveAllToBag = async () => {
    if (!user || wishlistIds.length === 0) return;

    setActionLoadingId("all");
    setError("");
    try {
      await Promise.all(
        wishlistIds.map(async (productId) => {
          const product = productsMap.get(productId);
          if (!product) return;

          await addToCart(user.uid, {
            id: product.id,
            title: product.name || product.title || product.id,
            price: product.price ?? 0,
            oldPrice: product.oldPrice ?? null,
            image: product.image || product.imageUrl || product.imgUrl || product.imageURL || "",
          });
        })
      );

      await clearWishlist(user.uid);
    } catch (err) {
      console.error(err);
      setError("Failed to move all items to cart.");
    } finally {
      setTimeout(() => setActionLoadingId(""), 500);
    }
  };

  return (
    <section className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-xl font-bold text-zinc-50">Wishlist ({wishlistIds.length})</h1>
          <button
            type="button"
            onClick={handleMoveAllToBag}
            disabled={wishlistIds.length === 0 || actionLoadingId === "all"}
            className="rounded border border-zinc-700 px-6 py-2 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {actionLoadingId === "all" ? "Moving..." : "Move All To Bag"}
          </button>
        </div>

        {error ? <p className="mb-4 text-sm text-red-400">{error}</p> : null}

        {loading ? (
          <div className="rounded-2xl border border-zinc-800 bg-[#111111] p-10 text-center text-zinc-400">
            Loading wishlist...
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const title = product.name || product.title || "Product";
              const imageUrl = product.image || product.imageUrl || product.imgUrl || product.imageURL;
              const busy = actionLoadingId === product.id;

              return (
                <div key={product.id} className="group rounded-md border border-zinc-800 bg-[#111111] p-4 transition-all duration-300 hover:scale-[1.02] hover:border-cyan-400">
                  <div className="relative rounded-md border border-zinc-800 bg-zinc-950 p-6">
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(product.id)}
                      disabled={busy}
                      className="absolute right-3 top-3 rounded-full border border-zinc-700 bg-[#111111] p-2 text-zinc-300 transition hover:border-cyan-400 hover:text-cyan-300 disabled:opacity-50"
                      aria-label="Delete from wishlist"
                    >
                      <Trash2 size={16} />
                    </button>

                    <button
                      type="button"
                      className="absolute right-3 top-14 rounded-full border border-zinc-700 bg-[#111111] p-2 text-zinc-300 transition hover:border-cyan-400 hover:text-cyan-300"
                      aria-label="Quick view"
                    >
                      <Eye size={16} />
                    </button>

                    <div className="flex h-40 items-center justify-center">
                      {imageUrl ? (
                        <img src={imageUrl} alt={title} className="h-full object-contain" />
                      ) : (
                        <div className="text-xs text-zinc-500">No image available</div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product.id)}
                      disabled={busy}
                      className="absolute inset-x-0 bottom-0 bg-cyan-400 py-2 text-sm font-bold tracking-wide text-zinc-950 transition hover:shadow-glow disabled:opacity-60"
                    >
                      {busy ? "Adding..." : "Add To Cart"}
                    </button>
                  </div>

                  <div className="space-y-2 pb-2 pt-4">
                    <div className="text-sm font-semibold text-zinc-100">{title}</div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="font-semibold text-cyan-300">${product.price ?? 0}</span>
                      {product.oldPrice ? <span className="text-zinc-500 line-through">${product.oldPrice}</span> : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-700 bg-[#111111] p-10 text-center">
            <p className="text-lg font-semibold text-zinc-100">Your Wishlist is empty</p>
            <p className="mt-3 text-sm text-zinc-400">
              Add products to your wishlist and come back later to move them to your bag.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/"
                className="inline-flex rounded-full bg-cyan-400 px-8 py-3 text-sm font-bold tracking-wide text-zinc-950 transition hover:shadow-glow"
              >
                Shop Now
              </Link>
            </div>
          </div>
        )}

        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
              <span className="h-4 w-2 rounded-sm bg-cyan-300" />
              Just For You
            </div>
            <button className="rounded border border-zinc-700 px-6 py-2 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-cyan-300">
              See All
            </button>
          </div>
          <div className="rounded-xl border border-dashed border-zinc-700 bg-[#111111] p-8 text-center text-sm text-zinc-400">
            Product recommendations can be connected here.
          </div>
        </div>
      </div>
    </section>
  );
}
