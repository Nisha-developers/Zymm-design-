const TAGS = ["Passport", "Visa", "Travel tips", "Japan"];

export default function Hero({
  image = "", // drop an image url here when you have one
  title = "Exploring Tokyo Spring: Everything You Need To Know",
  description = "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip. Ut enim ad minim. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip. Ut enim ad minim.",
  tags = TAGS,
}) {
  return (
    <section className="w-full bg-white py-4 md:bg-gradient-to-r md:from-neutral-200/70 md:via-neutral-100 md:to-neutral-200/70 md:py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-2 md:gap-10 lg:px-8">
        {/* image */}
        <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral-100 md:aspect-[16/11] md:bg-white">
          {image && (
            <img src={image} alt={title} className="h-full w-full object-cover" />
          )}
        </div>

        {/* content */}
        <div className="md:pr-6 lg:pr-16">
          <h1 className="text-[22px] font-bold leading-tight tracking-tight text-neutral-900 md:text-[28px] lg:text-[32px]">
            {title}
          </h1>

          <p className="mt-3 text-[13px] leading-relaxed text-neutral-700 md:mt-4 md:text-sm">
            {description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2 md:mt-5">
            {tags.map((tag) => (
              <li key={tag}>
                <a
                  href="#"
                  className="inline-block rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-neutral-900 shadow-sm ring-1 ring-neutral-200 transition hover:bg-neutral-900 hover:text-white"
                >
                  {tag}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}