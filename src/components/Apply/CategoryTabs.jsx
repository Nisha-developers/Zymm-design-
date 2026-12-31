import { useState } from "react";

const categories = ["All", "Development", "Design", "Marketing", "Graphics", "Video Editing"];

export default function CategoryTabs({ onChange }) {
  const [active, setActive] = useState("All");

  const select = (category) => {
    setActive(category);
    onChange?.(category);
  };

  return (
    <div className="flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden lg:my-6 lg:grid lg:grid-flow-col lg:auto-cols-fr lg:gap-2 lg:rounded-2xl lg:border lg:border-white/10 lg:bg-[#1e1e1e] lg:p-2">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => select(category)}
          aria-pressed={active === category}
          className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:px-6 sm:py-2.5 sm:text-base lg:rounded-xl lg:px-3 lg:py-3 lg:text-sm ${
            active === category ? "bg-[#7c53f6]" : "bg-[#262626] hover:bg-[#333333] lg:bg-transparent lg:text-neutral-300 lg:hover:bg-white/10 lg:hover:text-white"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}