export default function Hero({ videoSrc = "/hero.mp4", poster = "/hero-poster.jpg" }) {
  return (
    <section className="w-full bg-[#08090a]">
      {/* Text */}
      <div className="px-5 pt-20 md:px-10 md:pt-32 lg:px-[76px] lg:pt-[140px]">
        <h1 className="max-w-[560px] text-[44px] font-medium leading-[1.05] tracking-[-0.03em] text-white md:text-[64px] lg:text-[72px]">
          Help us craft
          <br />
          high-quality tools
        </h1>

        <div className="mt-6 flex flex-col gap-8 md:mt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[330px] text-[16px] leading-relaxed text-[#8a8f98] md:max-w-none md:text-[15px]">
            We are building a new species of product tool. Will you help us make it better?
          </p>
          <a
            href="#roles"
            className="text-[16px] text-[#8a8f98] transition-colors hover:text-white md:text-[15px]"
          >
            Open roles ↓
          </a>
        </div>
      </div>

      {/* Video */}
      <div className="mt-14 md:mt-20 md:px-8 lg:px-[47px]">
        <video
          src={videoSrc}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          className="aspect-[16/10] w-full bg-black object-cover md:aspect-video md:rounded-md"
        />
      </div>
    </section>
  );
}