import { ChevronLeft } from "lucide-react";

export default function ArticleHeader({
  category = "Features",
  title = "How to Use Message Apps to Communicate, and Share",
  date = "22 Januari 2024",
  time = "08:45 AM",
  image = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
  onBack,
}) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1200px] px-4 pb-6 pt-5 sm:px-8 lg:px-10">
        {/* Back */}
        <button
          onClick={onBack ?? (() => window.history.back())}
          className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-800 transition hover:text-black sm:text-xs"
        >
          <ChevronLeft size={14} strokeWidth={2} />
          Back
        </button>

        {/* Meta + title */}
        <div className="mx-auto mt-4 flex max-w-[640px] flex-col items-center text-center sm:mt-2">
          <span className="rounded-full bg-neutral-100 px-3.5 py-1.5 text-[10px] font-medium text-neutral-700 sm:text-[11px]">
            {category}
          </span>

          <h1 className="mt-5 text-[26px] font-semibold leading-[1.15] tracking-tight text-neutral-900 sm:text-[34px] lg:text-[40px]">
            {title}
          </h1>

          <div className="mt-4 flex items-center gap-2.5 text-[10px] text-neutral-500 sm:text-[11px]">
            <span>{date}</span>
            <span className="h-[3px] w-[3px] rounded-full bg-neutral-400" />
            <span>{time}</span>
          </div>
        </div>

        {/* Hero image */}
        <div className="mt-7 overflow-hidden rounded-xl sm:mt-9 sm:rounded-2xl">
          <img
            src={image}
            alt={title}
            className="h-[190px] w-full object-cover sm:h-[320px] lg:h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}