import ProductCard from "./ProductCard.jsx";
import coat from "../assets/north-coat.png";
import bag from "../assets/gucci-bag.png";
import cooler from "../assets/cpu-cooler.png";
import shelf from "../assets/bookshelf.png";

const products = [
  {
    id: "the-north-coat",
    title: "The North Coat",
    price: 260,
    oldPrice: 360,
    discount: "20%",
    rating: 5,
    reviews: 65,
    image: coat,
  },
  {
    id: "gucci-duffle-bag",
    title: "Gucci Duffle Bag",
    price: 960,
    oldPrice: 1160,
    discount: "15%",
    rating: 4,
    reviews: 65,
    image: bag,
  },
  {
    id: "rgb-liquid-cpu-cooler",
    title: "RGB Liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    discount: "10%",
    rating: 5,
    reviews: 65,
    image: cooler,
  },
  {
    id: "small-bookshelf",
    title: "Small Bookshelf",
    price: 360,
    oldPrice: 400,
    discount: "5%",
    rating: 4,
    reviews: 65,
    image: shelf,
  },
];

export default function BestSelling() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
            <span className="h-4 w-2 rounded-sm bg-cyan-300" />
            This Month
          </div>
          <h2 className="mt-2 text-2xl font-bold text-zinc-50">Best Selling Products</h2>
        </div>
        <button className="w-fit rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold tracking-wide text-zinc-950 hover:shadow-glow">
          View All
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}
