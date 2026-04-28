import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { Minus, Plus, RotateCcw, ShoppingCart, Star, Truck } from "lucide-react";

const FALLBACK_DESCRIPTION =
  "Experience high-performance quality with this premium product, crafted for reliability, comfort, and everyday elegance. Built with attention to detail and durable materials, it delivers excellent value and a polished finish for modern lifestyles.";

const FALLBACK_IMAGE = "https://via.placeholder.com/900x900?text=Product+Image";

const extractImageUrl = (value) => {
  if (typeof value === "string") return value.trim();
  if (value && typeof value === "object") {
    return (value.url || value.src || value.imageUrl || value.image || "").trim();
  }
  return "";
};

const normalizeImageList = (data) => {
  if (Array.isArray(data.imageUrls) && data.imageUrls.length > 0) {
    const normalized = data.imageUrls.map(extractImageUrl).filter(Boolean);
    if (normalized.length > 0) return normalized;
  }
  if (Array.isArray(data.images) && data.images.length > 0) {
    const normalized = data.images.map(extractImageUrl).filter(Boolean);
    if (normalized.length > 0) return normalized;
  }
  const single = extractImageUrl(data.imageUrl || data.image || data.imgUrl || data.imageURL);
  return single ? [single] : [FALLBACK_IMAGE];
};

export default function ProductDetails() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setProduct(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const ref = doc(db, "products", id);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          setProduct(null);
          setSelectedImage("");
          return;
        }

        const data = snap.data();
        const imageUrls = normalizeImageList(data);
        const normalized = {
          id: snap.id,
          ...data,
          name: data.name || data.title || "Premium Product",
          description:
            typeof data.description === "string" && data.description.trim().length > 0
              ? data.description
              : FALLBACK_DESCRIPTION,
          category: data.category || "Products",
          rating: Number(data.rating) || 4.6,
          reviews: Number(data.reviews) || 128,
          stock: Number(data.stock) || 20,
          price: Number(data.price) || Number(data.discountPrice) || 0,
          discountPrice: data.discountPrice ? Number(data.discountPrice) : null,
          imageUrls,
        };

        setProduct(normalized);
        setSelectedImage(imageUrls[0] || FALLBACK_IMAGE);
      } catch (error) {
        console.error("Failed to fetch product details:", error);
        setProduct(null);
        setSelectedImage("");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => Math.max(1, prev - 1));

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16 text-center text-zinc-300">
        Loading product details...
      </section>
    );
  }

  if (!product) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16 text-center text-zinc-300">
        Product not found.
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 text-zinc-100">
      <nav className="mb-8 text-sm text-zinc-400">
        <Link to="/" className="hover:text-cyan-300">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span>{product.category}</span>
        <span className="mx-2">/</span>
        <span className="text-zinc-100">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex gap-4">
          {product.imageUrls.length > 0 ? (
            <div className="flex w-20 flex-col gap-3">
              {product.imageUrls.map((url, index) => (
                <button
                  key={`${url}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(url)}
                  className={`overflow-hidden rounded-lg border ${
                    selectedImage === url ? "border-cyan-500" : "border-zinc-800"
                  }`}
                >
                  <img src={url} alt={`${product.name} ${index + 1}`} className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}

          <div className="flex-1 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
            <img
              src={selectedImage || FALLBACK_IMAGE}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
              <div className="flex items-center gap-1 text-cyan-300">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill={idx < Math.round(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span>
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="text-2xl font-semibold text-cyan-300">
                ${product.discountPrice || product.price}
              </span>
              {product.discountPrice ? (
                <span className="text-zinc-500 line-through">${product.price}</span>
              ) : null}
              <span className="rounded bg-emerald-600/80 px-2 py-1 text-xs">In Stock ({product.stock})</span>
            </div>
          </div>

          <p className="leading-7 text-zinc-300">{product.description}</p>

          <div className="flex items-center gap-4">
            <div className="flex items-center overflow-hidden rounded border border-zinc-700">
              <button type="button" onClick={decrement} className="px-3 py-2 hover:bg-zinc-800">
                <Minus size={16} />
              </button>
              <span className="px-4">{quantity}</span>
              <button type="button" onClick={increment} className="px-3 py-2 hover:bg-zinc-800">
                <Plus size={16} />
              </button>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-zinc-950 hover:brightness-110"
            >
              <ShoppingCart size={16} />
              Buy Now
            </button>
          </div>

          <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 text-cyan-300" size={20} />
              <div>
                <p className="font-semibold">Free Delivery</p>
                <p className="text-sm text-zinc-400">
                  Enter your postal code for delivery availability and estimated arrival date.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="mt-0.5 text-cyan-300" size={20} />
              <div>
                <p className="font-semibold">Return Delivery</p>
                <p className="text-sm text-zinc-400">
                  Enjoy easy 30-day returns for eligible items with fast processing and support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
