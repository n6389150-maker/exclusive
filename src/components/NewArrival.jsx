import ps5 from "../assets/ps5.png";
import women from "../assets/women-collection.png";
import speakers from "../assets/speakers.png";
import perfume from "../assets/perfume.png";

export default function NewArrival() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <span className="h-4 w-2 rounded-sm bg-cyan-300" />
          Featured
        </div>
        <h2 className="mt-2 text-2xl font-bold text-zinc-50">New Arrival</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-4 md:grid-rows-2">
        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111111] md:col-span-2 md:row-span-2">
          <img src={ps5} alt="PlayStation 5" className="h-full w-full object-cover opacity-95" />
          <div className="absolute left-6 top-6 max-w-xs">
            <h3 className="text-xl font-bold text-zinc-50">PlayStation 5</h3>
            <p className="mt-2 text-sm text-zinc-300">
              Black and White version of the PS5 coming out on sale.
            </p>
            <button className="mt-3 text-sm font-semibold text-cyan-300 underline">Shop Now</button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111111] md:col-span-2">
          <img src={women} alt="Women's Collection" className="h-full w-full object-cover opacity-95" />
          <div className="absolute left-6 top-6 max-w-xs">
            <h3 className="text-xl font-bold text-zinc-50">Women&apos;s Collection</h3>
            <p className="mt-2 text-sm text-zinc-300">
              Featured woman collections that give you another vibe.
            </p>
            <button className="mt-3 text-sm font-semibold text-cyan-300 underline">Shop Now</button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111111]">
          <img src={speakers} alt="Speakers" className="h-full w-full object-cover opacity-95" />
          <div className="absolute left-4 top-4">
            <h3 className="text-base font-bold text-zinc-50">Speakers</h3>
            <p className="mt-1 text-xs text-zinc-300">Amazon wireless speakers</p>
            <button className="mt-2 text-xs font-semibold text-cyan-300 underline">Shop Now</button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111111]">
          <img src={perfume} alt="Perfume" className="h-full w-full object-cover opacity-95" />
          <div className="absolute left-4 top-4">
            <h3 className="text-base font-bold text-zinc-50">Perfume</h3>
            <p className="mt-1 text-xs text-zinc-300">GUCCI INTENSE OUD EDP</p>
            <button className="mt-2 text-xs font-semibold text-cyan-300 underline">Shop Now</button>
          </div>
        </div>
      </div>
    </section>
  );
}
