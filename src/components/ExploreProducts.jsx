import { ArrowLeft, ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard.jsx";

export default function ExploreProducts({
  selectedCategory = "All",
  products = [],
  allProductsLabel = "Explore Our Products",
  viewAllLabel = "View All",
}) {
  const sectionTitle = selectedCategory === "All" ? allProductsLabel : selectedCategory;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
            <span className="h-4 w-2 rounded-sm bg-cyan-300" />
            Explore
          </div>
          <h2 className="mt-2 text-2xl font-bold text-zinc-50 transition-all duration-200">{sectionTitle}</h2>
        </div>
        <div className="flex gap-3">
          <button className="rounded-full border border-zinc-800 bg-[#111111] p-2 text-zinc-300 hover:border-cyan-400 hover:text-cyan-300">
            <ArrowLeft size={18} />
          </button>
          <button className="rounded-full border border-zinc-800 bg-[#111111] p-2 text-zinc-300 hover:border-cyan-400 hover:text-cyan-300">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.name || product.title}
              price={product.discountPrice || product.price}
              oldPrice={product.discountPrice ? product.price : null}
              image={product.imageUrls?.[0] || product.imageUrl || product.image}
              rating={5}
              reviews={0}
            />
          ))
        ) : (
          <p className="col-span-full py-10 text-center text-zinc-400">
            No products found for &quot;{selectedCategory}&quot;.
          </p>
        )}
      </div>

      <div className="mt-10 flex justify-center">
        <button className="rounded-lg bg-cyan-400 px-10 py-3 text-sm font-bold tracking-wide text-zinc-950 hover:shadow-glow">
          {viewAllLabel}
        </button>
      </div>
    </section>
  );
}
