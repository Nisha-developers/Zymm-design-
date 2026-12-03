import { Link } from "react-router-dom";

const POSTS = [
  {
    id: 1,
    date: "May 28, 2023",
    title: "Enhanced Security Measures: How Livevisa Protects Your Personal Data",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    author: { name: "Louis Prague", avatar: "" },
  },
  {
    id: 2,
    date: "May 28, 2023",
    title: "Livevisa's Latest Visa Application Process Improvements",
    description:
      "Ut enim ad minim veniam, quis a nostrud exercitation ullamco laboris nisi ut aliquip.",
    author: { name: "Kevin Sinnastra", avatar: "" },
  },
  {
    id: 3,
    date: "May 28, 2023",
    title: "Unlocking New Destinations: Livevisa Expands Coverage to South America",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliq p.",
    author: { name: "Lily J. Hannah", avatar: "" },
  },
];

function PostCard({ post }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl bg-black p-6 transition hover:ring-1 hover:ring-white/10 md:p-7">
      <div>
        <time
          dateTime={post.date}
          className="text-xs font-medium text-neutral-400"
        >
          {post.date}
        </time>

        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-white md:text-xl">
          <Link
            to="/PageDetails"
            className="transition hover:underline focus:outline-none focus-visible:underline"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-neutral-400 md:text-[15px]">
          {post.description}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 md:mt-8">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/90 text-xs font-semibold text-neutral-700">
          {post.author.avatar ? (
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            post.author.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")
          )}
        </span>
        <span className="text-sm font-medium text-white md:text-[15px]">
          {post.author.name}
        </span>
      </div>
    </article>
  );
}

export default function Newsroom({ posts = POSTS }) {
  return (
    <section id="newsroom" className="w-full bg-neutral-900 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            The newsroom
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-300 md:text-base">
            Follow our journey building a better product for users and teams.
          </p>
        </div>

        {/* cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {/* view more */}
        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            to="/PageDetails"
            className="inline-flex w-full items-center justify-center rounded-full border border-white/70 px-8 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 sm:w-auto"
          >
            View more
          </Link>
        </div>
      </div>
    </section>
  );
}