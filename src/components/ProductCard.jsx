import { onAuthStateChanged } from "firebase/auth";
import { Heart, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { addToCart } from "../services/cartService";
import { addToWishlist, getWishlistItems, removeFromWishlist } from "../services/wishlistService";

export default function ProductCard({
  product = null,
  id,
  title,
  price,
  oldPrice,
  discount,
  rating = 4,
  reviews = 88,
  image,
  className = "",
}) {
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const [toast, setToast] = useState("");
  const [userId, setUserId] = useState(auth.currentUser?.uid || null);

  const resolvedProduct = useMemo(
    () => ({
      id: product?.id || id || "",
      title: product?.title || product?.name || title || "Product",
      price: product?.discountPrice || product?.price || price || 0,
      oldPrice:
        product?.discountPrice && product?.price ? product.price : product?.oldPrice || oldPrice || null,
      discount: product?.discount || discount || null,
      rating: product?.rating || rating || 4,
      reviews: product?.reviews || reviews || 88,
      image:
        product?.imageUrls?.[0] ||
        product?.imageUrl ||
        product?.image ||
        product?.imgUrl ||
        product?.imageURL ||
        image ||
        "",
    }),
    [discount, id, image, oldPrice, price, product, rating, reviews, title]
  );

  const productId = useMemo(
    () => resolvedProduct.id || resolvedProduct.title,
    [resolvedProduct.id, resolvedProduct.title]
  );
  const productLink = resolvedProduct.id ? `/product/${resolvedProduct.id}` : "#";
  const canOpenDetails = Boolean(resolvedProduct.id);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUserId(currentUser?.uid || null);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!userId) {
      setIsWishlisted(false);
      return;
    }

    const unsubscribe = getWishlistItems(userId, (ids) => {
      setIsWishlisted(ids.includes(productId));
    });

    return () => unsubscribe();
  }, [productId, userId]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 1500);
    return () => clearTimeout(timer);
  }, [toast]);

  const ensureAuth = () => {
    if (!userId) {
      alert("Please log in first.");
      navigate("/login");
      return null;
    }
    return userId;
  };

  const productPayload = {
    id: productId,
    title: resolvedProduct.title,
    price: resolvedProduct.price,
    oldPrice: resolvedProduct.oldPrice,
    discount: resolvedProduct.discount,
    image: resolvedProduct.image,
  };

  const handleAddToCart = async () => {
    if (isCartLoading) return;
    const uid = ensureAuth();
    if (!uid) return;

    setIsCartLoading(true);
    try {
      await addToCart(uid, productPayload);
      setToast("Added to Cart");
    } catch (error) {
      console.error(error);
      alert("Failed to add product to cart.");
    } finally {
      setTimeout(() => setIsCartLoading(false), 500);
    }
  };

  const handleToggleWishlist = async () => {
    if (isWishlistLoading) return;
    const uid = ensureAuth();
    if (!uid) return;

    setIsWishlistLoading(true);
    try {
      if (isWishlisted) {
        await removeFromWishlist(uid, productId);
        setToast("Removed from Wishlist");
      } else {
        await addToWishlist(uid, productId);
        setToast("Added to Wishlist");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to update wishlist.");
    } finally {
      setTimeout(() => setIsWishlistLoading(false), 500);
    }
  };

  return (
    <div
      className={`group relative w-full rounded-xl border border-zinc-800 bg-[#111111] p-4 transition-all duration-300 hover:scale-[1.02] hover:border-cyan-400 ${className}`.trim()}
    >
      <div className="relative rounded-xl border border-zinc-800 bg-zinc-950 p-6 z-10">
        {resolvedProduct.discount ? (
          <span className="absolute left-4 top-4 rounded-md bg-cyan-400 px-2 py-1 text-xs font-bold text-zinc-950">
            -{resolvedProduct.discount}
          </span>
        ) : null}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleToggleWishlist();
          }}
          disabled={isWishlistLoading}
          className={`absolute right-4 top-4 rounded-full border border-zinc-700 bg-[#111111] p-2 transition-all duration-300 ${
            isWishlisted ? "text-cyan-300" : "text-zinc-400 hover:border-cyan-400 hover:text-cyan-300"
          } ${isWishlistLoading ? "cursor-not-allowed opacity-70" : ""}`}
          aria-label="Toggle wishlist"
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {canOpenDetails ? (
          <Link to={productLink} aria-label={`View ${resolvedProduct.title}`} className="block">
            <div className="flex h-40 items-center justify-center">
              <img src={resolvedProduct.image} alt={resolvedProduct.title} className="h-full object-contain" />
            </div>
          </Link>
        ) : (
          <div className="flex h-40 items-center justify-center">
            <img src={resolvedProduct.image} alt={resolvedProduct.title} className="h-full object-contain" />
          </div>
        )}
      </div>

      <div className="space-y-2 pb-2 pt-4 z-10">
        {canOpenDetails ? (
          <Link to={productLink} className="text-sm font-semibold text-zinc-100 hover:text-cyan-300">
            {resolvedProduct.title}
          </Link>
        ) : (
          <div className="text-sm font-semibold text-zinc-100">{resolvedProduct.title}</div>
        )}
        <div className="flex items-center gap-3 text-sm">
          <span className="font-semibold text-cyan-300">${resolvedProduct.price}</span>
          {resolvedProduct.oldPrice ? (
            <span className="text-zinc-500 line-through">${resolvedProduct.oldPrice}</span>
          ) : null}
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <div className="flex items-center gap-1 text-cyan-300">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} size={14} fill={idx < resolvedProduct.rating ? "currentColor" : "none"} />
            ))}
          </div>
          <span>({resolvedProduct.reviews})</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleAddToCart();
          }}
          disabled={isCartLoading}
          className="mt-2 w-full rounded-lg bg-cyan-400 py-2 text-sm font-bold tracking-wide text-zinc-950 transition duration-300 hover:shadow-glow disabled:opacity-60"
        >
          {isCartLoading ? "Adding..." : "Add To Cart"}
        </button>
      </div>

      {toast ? (
        <div className="pointer-events-none absolute right-2 top-2 z-20 rounded border border-cyan-500/60 bg-[#111111] px-3 py-1 text-xs font-medium text-cyan-300">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
