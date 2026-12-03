import React, { useRef, useState } from "react";

const ARTICLES = [
  {
    id: 1,
    badge: "Tips & Tricks",
    title: "Tips to Safeguard Your Messages and Privacy",
    excerpt:
      "Dive into actionable tips for securing your messages and protecting your privacy from unauthorized access. From enabling end-to-end...",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    href: "#article-safeguard-messages",
  },
  {
    id: 2,
    badge: "Features",
    title: "Customizing Your Snappy Experience",
    excerpt:
      "Make your messaging app truly yours by exploring the various customization options available, from themes and wallpapers to unique notification soun...",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    href: "#article-customizing-experience",
  },
  {
    id: 3,
    badge: "Features",
    title: "The Technology Pioneering Instant Messaging",
    excerpt:
      "Uncover the technological marvels that make instant messaging possible. From server infrastructure to real-time communication protocols...",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    href: "#article-technology-pioneering",
  },
  {
    id: 4,
    badge: "Tips & Tricks",
    title: "Managing Group Chats Without Losing Focus",
    excerpt:
      "Keep team and family group conversations productive with smart muting, pinned updates, and clear thread etiquette...",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    href: "#article-managing-group-chats",
  },
];

export default function RecommendedArticles() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalPages = ARTICLES.length;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || el.clientWidth;
    const index = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.min(Math.max(index, 0), totalPages - 1));
  };

  const scrollToSlide = (index) => {
    const el = scrollRef.current;
    setActiveIndex(index);
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || el.clientWidth;
    el.scrollTo({
      left: index * (cardWidth + 24),
      behavior: "smooth",
    });
  };

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16">
      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">
        Recommended Articles
      </h2>

      {/* Cards Container: horizontal snap slider on mobile, 3-column grid on desktop */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar"
      >
        {ARTICLES.slice(0, 3).map((article) => (
          <a
            key={article.id}
            href={article.href}
            className="group shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-start block"
          >
            {/* Thumbnail Image with Overlay Badge */}
            <div className="relative h-44 sm:h-48 w-full rounded-xl overflow-hidden bg-gray-100 mb-3.5">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-medium text-white bg-black/45 backdrop-blur-xs rounded-md">
                {article.badge}
              </span>
            </div>

            {/* Article Title & Excerpt */}
            <h3 className="text-sm sm:text-[15px] font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>
            <p className="mt-1.5 text-xs text-gray-500 leading-relaxed line-clamp-2">
              {article.excerpt}
            </p>
          </a>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-8 md:hidden">
        {[0, 1, 2].map((dotIndex) => {
          const isActive = activeIndex % 3 === dotIndex;
          return (
            <button
              key={dotIndex}
              type="button"
              onClick={() => scrollToSlide(dotIndex)}
              aria-label={`Go to slide ${dotIndex + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                isActive
                  ? "w-5 bg-blue-500"
                  : "w-1.5 bg-pink-100 hover:bg-pink-200"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}