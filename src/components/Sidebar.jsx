import { Check, ChevronRight } from "lucide-react";

const fallbackCategories = ["All", "Electronics", "Men's Fashion", "Women's Fashion"];

export default function Sidebar({ activeCategories = [], onCategorySelect, categories = fallbackCategories }) {
  return (
    <aside className="md:border-r md:border-zinc-800 md:pr-4">
      <ul className="flex gap-3 overflow-x-auto pb-2 text-sm text-zinc-300 md:block md:space-y-3 md:overflow-visible md:pb-0">
        {categories.map((category, idx) => {
          const isActive =
            category === "All" ? activeCategories.length === 0 : activeCategories.includes(category);
          return (
            <li key={category}>
              <button
                type="button"
                onClick={() => onCategorySelect(category)}
                className={`flex w-full shrink-0 items-center justify-between gap-2 rounded-full border px-4 py-2 text-left transition md:rounded-none md:border-0 md:px-0 md:py-0 ${
                  isActive
                    ? "border-cyan-400 bg-cyan-500/10 text-cyan-300 font-semibold md:bg-transparent"
                    : "border-zinc-800 text-zinc-300 hover:border-cyan-400 hover:text-cyan-300"
                }`}
              >
                <span className="flex items-center gap-2">
                  {category}
                  {isActive ? <Check size={14} className="text-cyan-300" /> : null}
                </span>
                {idx < 3 ? <ChevronRight size={16} className="hidden text-zinc-500 md:block" /> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
