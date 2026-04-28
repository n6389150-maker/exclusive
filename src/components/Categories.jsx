import { Camera, Gamepad2, Headphones, Monitor, Smartphone, Watch } from "lucide-react";

const categories = [
  { name: "Phones", icon: Smartphone },
  { name: "Computers", icon: Monitor },
  { name: "SmartWatch", icon: Watch },
  { name: "Camera", icon: Camera, active: true },
  { name: "Headphones", icon: Headphones },
  { name: "Gaming", icon: Gamepad2 },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <span className="h-4 w-2 rounded-sm bg-cyan-300" />
          Categories
        </div>
        <h2 className="mt-2 text-2xl font-bold text-zinc-50">Browse By Category</h2>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-6">
        {categories.map((item) => {
          const Icon = item.icon;
          const activeClasses = item.active
            ? "bg-cyan-400 text-zinc-950 border-cyan-400 font-semibold"
            : "bg-[#111111] text-zinc-200 border-zinc-800 hover:border-cyan-400 hover:text-cyan-300";
          return (
            <button
              key={item.name}
              className={`flex min-w-[140px] flex-col items-center gap-3 rounded-md border p-6 text-sm font-medium transition-colors sm:min-w-0 ${activeClasses}`}
            >
              <Icon size={28} />
              {item.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
