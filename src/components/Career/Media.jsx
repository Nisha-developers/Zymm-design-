const items = [
  { title: "A conversation on quality", by: "Karri Saarinen", img: "/media/quality.jpg", href: "#" },
  { title: "Building the sync engine", by: "Tuomas Artman", img: "/media/sync.jpg", href: "#" },
  { title: "Inside design at Linear", by: "Designer Fund", img: "/media/design.jpg", href: "#" },
  { title: "At home with Karri Saarinen", by: "Indie", img: "/media/home.jpg", href: "#" },
  { title: "Move fast with little process", by: "The Pragmatic Engineer", img: "/media/process.jpg", href: "#" },
];

export default function Media() {
  return (
    <section className="w-full bg-[#08090a] pt-10 md:pt-12">
      <ul
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:grid md:snap-none md:grid-cols-5 md:gap-2 md:overflow-visible md:px-10 lg:px-[76px] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.title} className="w-[240px] shrink-0 snap-start md:w-auto">
            <a href={item.href} className="group block">
              <div className="aspect-[16/9] overflow-hidden rounded bg-[#15171a]">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-5 text-[15px] font-semibold leading-snug text-white md:text-[14px]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] text-[#8a8f98] md:text-[13px]">
                {item.by}
                <span className="ml-1.5 md:hidden" aria-hidden="true">→</span>
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}