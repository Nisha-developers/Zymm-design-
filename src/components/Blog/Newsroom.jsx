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
    <article className="flex flex-col justify-between rounded-2xl bg-black p-5 md:p-5">
      <div>
        <time className="text-[10px] font-medium text-white">{post.date}</time>

        <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-white md:text-[15px]">
          <a href="#" className="hover:underline">{post.title}</a>
        </h3>

        <p className="mt-3 text-xs leading-relaxed text-neutral-400 md:text-[10px]">
          {post.description}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 md:mt-8">
        <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white md:h-8 md:w-8">
          {post.author.avatar && (
            <img src={post.author.avatar} alt={post.author.name} className="h-full w-full object-cover" />
          )}
        </span>
        <span className="text-xs font-semibold text-white md:text-[10px]">{post.author.name}</span>
      </div>
    </article>
  );
}

export default function Newsroom({ posts = POSTS }) {
  return (
    <section id="newsroom" className="w-full bg-neutral-900 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* header */}
        <div className="text-center">
          <h2 className="text-[28px] font-semibold tracking-tight text-white md:text-[26px]">
            The newsroom
          </h2>
          <p className="mx-auto mt-3 max-w-[260px] text-[13px] leading-relaxed text-white md:max-w-[220px] md:text-[10px]">
            Follow our journey building a better product for users and teams.
          </p>
        </div>

        {/* cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-3 md:gap-5">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        {/* view more */}
        <div className="mt-8 flex justify-center md:mt-10">
          <a
            href="#"
            className="w-full rounded-full border border-white/70 px-8 py-3 text-center text-xs font-medium text-white transition hover:bg-white hover:text-black md:w-auto md:py-1.5 md:text-[10px]"
          >
            View more
          </a>
        </div>
      </div>
    </section>
  );
}