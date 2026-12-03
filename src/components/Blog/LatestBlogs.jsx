import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const DESC_A =
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip. Ut enim ad minim.";
const DESC_B =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const BLOGS = [
  { id: 1, title: "Lost Passport Nightmare? Here's What You Need to Do", description: DESC_A, image: "", tags: ["Passport", "Visa"] },
  { id: 2, title: "Exploring Iceland: Visa-Free Travel and Must-Know Information", description: DESC_B, image: "", tags: ["Travel tips", "Visa", "Iceland"] },
  { id: 3, title: "Unlocking the Wonders of Norway: Visa Requirements and Travel Tips", description: DESC_A, image: "", tags: ["Passport", "Visa", "Travel tips", "Norway"] },
  { id: 4, title: "The Power of a Second Passport: Benefits and How to Obtain Dual Citizenship", description: DESC_B, image: "", tags: ["Passport"] },
  { id: 5, title: "Essential Travel Documents: What You Need Beyond Your Passport and Destination", description: DESC_B, image: "", tags: ["Travel tips", "Visa", "Passport"] },
  { id: 6, title: "A Comprehensive Guide to Obtaining a Tourist Visa for Japan", description: DESC_B, image: "", tags: ["Visa", "Travel tips", "Japan"] },
  { id: 7, title: "Schengen Visa Made Simple: Documents, Fees and Timelines", description: DESC_A, image: "", tags: ["Visa", "Travel tips"] },
  { id: 8, title: "Thailand E-Visa Walkthrough: Apply Online in Minutes", description: DESC_B, image: "", tags: ["Visa", "Thailand"] },
  { id: 9, title: "Renewing Your Passport Abroad: A Step-by-Step Checklist", description: DESC_A, image: "", tags: ["Passport", "Travel tips"] },
];

const COUNTRIES = ["Iceland", "Japan", "Norway", "Thailand"];

/* ---------- icons ---------- */
const ChipIcon = ({ type }) => {
  const paths = {
    all: <path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z" fill="#fff" />,
    visa: <path d="M7 4h10v16H7zM10 8h4M10 12h4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />,
    passport: <circle cx="12" cy="12" r="5" stroke="#fff" strokeWidth="2.2" fill="none" />,
    "travel tips": <path d="M12 4l2.2 5.8L20 12l-5.8 2.2L12 20l-2.2-5.8L4 12l5.8-2.2z" fill="#fff" />,
  };
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-900">
      <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden="true">
        {paths[type.toLowerCase()] ?? paths.all}
      </svg>
    </span>
  );
};

const Chevron = () => (
  <span className="pointer-events-none absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-900">
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

/* ---------- card ---------- */
function BlogCard({ blog }) {
  return (
    <article className="flex flex-col">
      <Link
        to="/PageDetails"
        className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-2xl"
      >
        <div className="block aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-100 transition">
          {blog.image ? (
            <img
              src={blog.image}
              alt={blog.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
              Image coming soon
            </div>
          )}
        </div>

        <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-neutral-900 group-hover:underline md:text-xl">
          {blog.title}
        </h3>
      </Link>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600 md:text-[15px]">
        {blog.description}
      </p>

      <ul className="mt-3 flex flex-wrap gap-2">
        {blog.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-800 md:text-[13px]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ---------- section ---------- */
const FILTERS = ["All blogs", "Visa", "Passport", "Travel tips"];

export default function LatestBlogs() {
  const [filter, setFilter] = useState("All blogs");
  const [country, setCountry] = useState("");

  const visible = useMemo(
    () =>
      BLOGS.filter(
        (b) =>
          (filter === "All blogs" || b.tags.includes(filter)) &&
          (!country || b.tags.includes(country))
      ),
    [filter, country]
  );

  const toggle = (f) => setFilter((cur) => (cur === f && f !== "All blogs" ? "All blogs" : f));

  return (
    <section
      id="blogs"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      {/* header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="md:max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl md:text-4xl">
            Latest blogs
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-700 md:text-base">
            Get the most recent updates about visa, passport and travel requirements of your destinations.
          </p>

          {/* filter chips */}
          <ul
            role="group"
            aria-label="Filter blogs by category"
            className="mt-5 flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <li key={f} className={f === "All blogs" ? "hidden md:block" : ""}>
                  <button
                    type="button"
                    onClick={() => toggle(f)}
                    aria-pressed={active}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 ${
                      active
                        ? "bg-neutral-200 ring-1 ring-neutral-900/10"
                        : "bg-neutral-100 hover:bg-neutral-200"
                    }`}
                  >
                    <ChipIcon type={f} />
                    {f}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* country select */}
        <div className="relative w-full md:mt-1 md:w-56 md:shrink-0">
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            aria-label="Choose country"
            className="min-h-11 w-full appearance-none rounded-full bg-neutral-100 px-4 py-2.5 pr-12 text-sm text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <option value="">Choose country</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
      </div>

      {/* grid */}
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
        {visible.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-base text-neutral-500">No blogs match those filters.</p>
          <button
            type="button"
            onClick={() => {
              setFilter("All blogs");
              setCountry("");
            }}
            className="mt-4 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}