import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { getCartItems, removeFromCart, updateCartQty } from "../services/cartService";

export default function Cart() {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        navigate("/login");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!user) return;

    setLoading(true);
    setError("");
    try {
      const unsubscribe = getCartItems(user.uid, (items) => {
        setCartItems(items);
        setLoading(false);
      });
      return () => unsubscribe();
    } catch (err) {
      console.error(err);
      setError("Failed to load cart.");
      setLoading(false);
    }
  }, [user]);

  const handleQuantityChange = async (productId, newQty) => {
    if (!user || newQty < 1) return;

    setActionLoadingId(productId);
    setError("");
    try {
      await updateCartQty(user.uid, productId, newQty);
    } catch (err) {
      console.error(err);
      setError("Failed to update quantity.");
    } finally {
      setTimeout(() => setActionLoadingId(""), 500);
    }
  };

  const handleRemove = async (productId) => {
    if (!user) return;

    setActionLoadingId(productId);
    setError("");
    try {
      await removeFromCart(user.uid, productId);
    } catch (err) {
      console.error(err);
      setError("Failed to remove item.");
    } finally {
      setTimeout(() => setActionLoadingId(""), 500);
    }
  };

  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.price ?? 0) * curr.quantity, 0);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-zinc-400">Loading your cart...</p>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-center gap-2 text-sm text-zinc-400">
        <Link to="/" className="hover:text-cyan-300">Home</Link>
        <span>/</span>
        <span className="font-medium text-zinc-100">Cart</span>
      </div>

      {error ? <p className="mb-4 text-sm text-red-400">{error}</p> : null}

      {cartItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-700 bg-[#111111] py-20 text-center">
          <p className="text-lg font-medium text-zinc-300">Your cart is currently empty.</p>
          <Link to="/" className="mt-6 inline-flex rounded bg-cyan-400 px-10 py-3 text-sm font-bold tracking-wide text-zinc-950 transition hover:shadow-glow">
            Return To Shop
          </Link>
        </div>
      ) : (
        <div className="grid gap-10">
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-y-4 text-left">
              <thead>
                <tr className="bg-[#111111] text-sm font-medium">
                  <th className="rounded-l-lg border-y border-l border-zinc-800 px-6 py-4">Product</th>
                  <th className="border-y border-zinc-800 px-6 py-4">Price</th>
                  <th className="border-y border-zinc-800 px-6 py-4">Quantity</th>
                  <th className="rounded-r-lg border-y border-r border-zinc-800 px-6 py-4 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.productId} className="group bg-[#111111] transition hover:border-cyan-400">
                    <td className="rounded-l-lg border-y border-l border-zinc-800 px-6 py-6">
                      <div className="flex items-center gap-4">
                        <div className="relative flex h-14 w-14 items-center justify-center rounded border border-zinc-800 bg-zinc-950 p-2">
                          <img
                            src={item.imageUrls?.[0] || item.image || item.imageUrl || item.imgUrl || ""}
                            alt={item.title || item.name || item.productId}
                            className="max-h-full object-contain"
                          />
                          <button
                            onClick={() => handleRemove(item.productId)}
                            disabled={actionLoadingId === item.productId}
                            className="absolute -left-2 -top-2 rounded-full bg-cyan-400 p-1 text-zinc-950 opacity-0 transition group-hover:opacity-100 disabled:opacity-50"
                            aria-label="Remove item"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                        <span className="line-clamp-1 text-sm font-medium text-zinc-100">
                          {item.title || item.name || item.productId}
                        </span>
                      </div>
                    </td>
                    <td className="border-y border-zinc-800 px-6 py-6 text-sm text-zinc-100">${item.price ?? 0}</td>
                    <td className="border-y border-zinc-800 px-6 py-6">
                      <div className="flex w-20 items-center justify-between rounded border border-zinc-700 bg-zinc-950 px-2 py-1.5">
                        <span className="text-sm font-medium text-zinc-100">{item.quantity}</span>
                        <div className="flex flex-col gap-0.5">
                          <button
                            onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                            disabled={actionLoadingId === item.productId}
                          >
                            <ChevronUp size={14} className="text-zinc-400 hover:text-cyan-300" />
                          </button>
                          <button
                            onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                            disabled={actionLoadingId === item.productId}
                          >
                            <ChevronDown size={14} className="text-zinc-400 hover:text-cyan-300" />
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="rounded-r-lg border-y border-r border-zinc-800 px-6 py-6 text-right text-sm font-semibold text-cyan-300">
                      ${(item.price ?? 0) * item.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div />
            <aside className="rounded border border-zinc-800 bg-[#111111] p-6 md:p-8">
              <h2 className="mb-6 text-xl font-bold text-zinc-50">Cart Total</h2>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-zinc-800 pb-4 text-sm text-zinc-300">
                  <span>Subtotal:</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-4 text-sm text-zinc-300">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between pt-2 text-base font-semibold text-zinc-100">
                  <span>Total:</span>
                  <span className="text-cyan-300">${subtotal}</span>
                </div>
                <Link
                  to="/checkout"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-cyan-400 py-4 text-sm font-bold tracking-wide text-zinc-950 transition duration-300 hover:shadow-glow"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </aside>
          </div>
        </div>
      )}
    </section>
  );
}
