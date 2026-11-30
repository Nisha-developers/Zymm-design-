const TAGS = ["Passport", "Visa", "Travel tips", "Japan"];

export default function Hero({
  image = "", // drop an image url here when you have one
  title = "Exploring Tokyo Spring: Everything You Need To Know",
  description =
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip. Ut enim ad minim. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip. Ut enim ad minim.",
  tags = TAGS,
}) {
  return (
    <section className="w-full bg-white py-6 md:bg-gradient-to-r md:from-neutral-200/70 md:via-neutral-100 md:to-neutral-200/70 md:py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-2 md:gap-10 lg:gap-14 lg:px-8">
        {/* Image */}
        <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-100 sm:rounded-3xl md:aspect-[16/11] md:bg-white">
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-neutral-400 text-sm">
              {/* Placeholder — remove when you add an image */}
              Image coming soon
            </div>
          )}
        </div>

        {/* Content */}
        <div className="md:pr-4 lg:pr-12">
          <h1
            className="font-bold leading-tight tracking-tight text-neutral-900"
            style={{ fontSize: "clamp(1.5rem, 1.15rem + 1.75vw, 2.25rem)" }}
          >
            {title}
          </h1>

          <p
            className="mt-3 leading-relaxed text-neutral-700 md:mt-4"
            style={{ fontSize: "clamp(0.9375rem, 0.875rem + 0.35vw, 1.0625rem)" }}
          >
            {description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2 md:mt-6">
            {tags.map((tag) => (
              <li key={tag}>
                <a
                  href="#"
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 shadow-sm ring-1 ring-neutral-200 transition hover:bg-neutral-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 md:min-h-0 md:px-4 md:py-2"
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