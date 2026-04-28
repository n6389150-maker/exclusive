import jblImage from "../assets/JBL_BOOMBOX_2_HERO_020_x1 (1) 1.png";

const timer = [
  { label: "Hours", value: "23" },
  { label: "Days", value: "05" },
  { label: "Minutes", value: "59" },
  { label: "Seconds", value: "35" },
];

export default function MusicExperienceBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid items-center gap-8 rounded-xl border border-zinc-800 bg-[#111111] px-8 py-12 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <div className="text-sm font-semibold text-cyan-300">Categories</div>
          <h2 className="max-w-lg text-3xl font-bold leading-tight text-zinc-50 md:text-4xl">
            Enhance Your Music Experience
          </h2>
          <div className="flex flex-wrap gap-4">
            {timer.map((item) => (
              <div
                key={item.label}
                className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-zinc-700 bg-zinc-950 text-center text-zinc-100"
              >
                <span className="text-lg font-bold leading-tight">{item.value}</span>
                <span className="text-[10px] font-medium uppercase tracking-wide text-zinc-300">{item.label}</span>
              </div>
            ))}
          </div>
          <button className="rounded-lg bg-cyan-400 px-8 py-3 text-sm font-bold tracking-wide text-zinc-950 hover:shadow-glow">
            Buy Now!
          </button>
        </div>
        <div className="flex items-center justify-center">
          <img
            src={jblImage}
            alt="JBL Speaker"
            className="w-full max-w-sm object-contain"
          />
        </div>
      </div>
    </section>
  );
}
