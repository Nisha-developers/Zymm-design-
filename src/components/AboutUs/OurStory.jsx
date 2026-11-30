import Reveal from "./Reveal";

export default function OurStory({
  image = "https://framerusercontent.com/images/e07TkbOvslAUcgl6fkzKlo8Jyw.jpg?scale-down-to=1024&width=3024&height=4032", // pass your photo url, e.g. "/images/our-story.jpg"
  imageAlt = "The Dribbble team walking down a sunny street",
}) {
  return (
    <section id="our-story" className="w-full bg-white px-5 pb-16 pt-2 md:px-6 md:pb-24 md:pt-6">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12 lg:gap-16">
        {/* image */}
        <Reveal className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-200 md:aspect-[1.09/1] md:rounded-[40px]">
          {image && <img src={image} alt={imageAlt} className="h-full w-full object-cover" />}
        </Reveal>

        {/* text */}
        <div className="text-[#0d0c22]">
          <Reveal as="h2" className="text-center text-[40px] font-bold leading-none tracking-tight md:text-left md:text-[56px] lg:text-[64px]">
            Our Story
          </Reveal>

          <div className="mt-8 space-y-6 text-base leading-[1.4] md:mt-8 md:text-[15px] lg:text-base">
            <Reveal as="p">
              Dribbble began in 2009 as a small, invite-only space for designers to share work and feedback. It
              quickly became known as the design world’s “cool kids’ table,” where creativity, community, and craft
              came together.
            </Reveal>

            <Reveal as="p">
              <strong className="font-bold text-[#ea4c89]">In 2021, we opened our doors to all designers.</strong>{" "}
              Dropping the invite-only model brought in fresh talent while keeping the trusted vibe that made
              Dribbble special.
            </Reveal>

            <Reveal as="p">
              <strong className="font-bold text-[#ea4c89]">Then in 2024, we launched the Dribbble Marketplace.</strong>{" "}
              It was a game-changer. Designers could now sell work, land clients, and grow their income, all in one
              place.
            </Reveal>

            <Reveal as="p">
              Now, we’re focused on helping designers do work they’re proud of and get paid for it. We’ve shifted
              from ad-based to revenue-sharing, putting our mission at the core: helping creatives thrive creatively
              and financially. Supporting creativity isn’t just our motto. It’s the future we’re building together.
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}