import iphoneBanner from "../assets/iphone-banner.png";
import Sidebar from "./Sidebar.jsx";

export default function Hero({ activeCategories, onCategorySelect, categories }) {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-[220px_1fr] md:py-16">
      <Sidebar
        activeCategories={activeCategories}
        onCategorySelect={onCategorySelect}
        categories={categories}
      />

      <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111111]">
        <div className="grid h-full grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-[1fr_320px]">
          <div className="flex flex-col justify-center gap-4">
            <div className="text-sm uppercase tracking-widest text-cyan-300">iPhone 14 Series</div>
            <h1 className="text-3xl font-bold leading-tight text-zinc-50 sm:text-4xl md:text-5xl">
              Up to 10% off Voucher
            </h1>
            <button className="mt-2 w-fit rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold tracking-wide text-zinc-950 hover:shadow-glow">
              Shop Now
            </button>
          </div>
          <div className="flex items-center justify-center">
            <img
              src={iphoneBanner}
              alt="Apple iPhone Banner"
              className="w-full max-w-xs object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
