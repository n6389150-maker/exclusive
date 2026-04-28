import ProductCard from "./ProductCard.jsx";
import { useTranslation } from "react-i18next";
import gamepad from "../assets/g92-gamepad.png";
import keyboard from "../assets/ak900-keyboard.png";
import monitor from "../assets/gaming-monitor.png";
import chair from "../assets/comfort-chair.png";

export const FLASH_SALES_FALLBACK_PRODUCTS = [
  {
    id: "havit-hv-g92-gamepad",
    title: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    discount: "40%",
    rating: 5,
    reviews: 88,
    image: gamepad,
    category: "flash sales",
    isFlashSale: true,
  },
  {
    id: "ak-900-wired-keyboard",
    title: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    discount: "35%",
    rating: 4,
    reviews: 75,
    image: keyboard,
    category: "flash sales",
    isFlashSale: true,
  },
  {
    id: "ips-lcd-gaming-monitor",
    title: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    discount: "30%",
    rating: 5,
    reviews: 99,
    image: monitor,
    category: "flash sales",
    isFlashSale: true,
  },
  {
    id: "s-series-comfort-chair",
    title: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    discount: "25%",
    rating: 4,
    reviews: 99,
    image: chair,
    category: "flash sales",
    isFlashSale: true,
  },
];

const normalizeFlashProduct = (product) => ({
  id: product.id || product.productId || product.title || product.name,
  title: product.title || product.name || "Product",
  price: product.discountPrice || product.price || 0,
  oldPrice: product.discountPrice ? product.price : product.oldPrice || null,
  discount: product.discount || null,
  rating: product.rating || 5,
  reviews: product.reviews || 0,
  image: product.imageUrls?.[0] || product.image || product.imageUrl || product.imgUrl || product.imageURL || "",
});

export default function FlashSales({ products = FLASH_SALES_FALLBACK_PRODUCTS }) {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
            <span className="h-4 w-2 rounded-sm bg-cyan-300" />
            Today&apos;s
          </div>
          <h2 className="mt-2 text-2xl font-bold text-zinc-50">{t("home.flash_sales")}</h2>
        </div>
        <div className="flex items-center gap-6">
          {[
            { label: "Days", value: "03" },
            { label: "Hours", value: "23" },
            { label: "Minutes", value: "19" },
            { label: "Seconds", value: "56" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-xs text-zinc-400">{item.label}</div>
              <div className="text-2xl font-bold text-zinc-100">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id || product.productId || product.title} {...normalizeFlashProduct(product)} />
        ))}
      </div>
    </section>
  );
}
