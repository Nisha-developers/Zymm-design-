import { useState } from "react";

const items = [
  {
    label: "Home",
    icon: (
      <path d="M12 3 4 9.5V18a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9.5ZM11 14.5h2V18h-2Z" fillRule="evenodd" />
    ),
  },
  {
    label: "Categories",
    icon: (
      <>
        <circle cx="7" cy="7" r="3.2" />
        <rect x="13.8" y="3.8" width="6.4" height="6.4" rx="2.4" />
        <rect x="3.8" y="13.8" width="6.4" height="6.4" rx="1.6" />
        <circle cx="17" cy="17" r="3.2" />
      </>
    ),
  },
  {
    label: "Bag",
    icon: (
      <>
        <path d="M8 4h8l4 5v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
        <path d="M9 4v9h6V4" fill="none" />
      </>
    ),
  },
  {
    label: "Settings",
    icon: (
      <>
        <path d="m12 2.5 8 4.75v9.5l-8 4.75-8-4.75v-9.5Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
];

export default function BottomNav({ onChange }) {
  const [active, setActive] = useState("Home");

  return (
    <nav className="pointer-events-none lg:hidden fixed inset-x-0 bottom-0 z-50 px-6 pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <ul className="pointer-events-auto mx-auto flex max-w-sm items-center justify-between rounded-[2rem] border border-white/10 bg-[#1e1e1e]/80 px-4 py-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {items.map(({ label, icon }) => {
          const isActive = active === label;
          return (
            <li key={label}>
              <button
                type="button"
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setActive(label);
                  onChange?.(label);
                }}
                className="flex h-12 w-12 sm:w-14 flex-col items-center justify-center gap-1 rounded-xl text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  fill={isActive && label === "Home" ? "currentColor" : "none"}
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  {icon}
                </svg>
                <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-white" : "bg-transparent"}`} />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}