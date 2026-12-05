export default function Quest() {
  return (
    <section className="w-full bg-[#08090a] px-5 py-16 md:px-10 md:py-24 lg:px-[76px] lg:py-[88px]">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr] lg:gap-0">
        <h2 className="text-[26px] font-medium leading-tight tracking-[-0.02em] text-white md:text-[32px] lg:text-[48px] lg:leading-[1.05] lg:tracking-[-0.03em]">
          On a quest
          <br className="hidden lg:block" /> for quality
        </h2>

        <div className="max-w-[520px] lg:max-w-[535px] lg:pl-[30px]">
          <p className="text-[18px] leading-[1.5] text-[#8a8f98] lg:text-[24px] lg:leading-[1.35] lg:text-[#d0d6e0]">
            We believe that there is a lost art of building software. A craftsmanship that yields
            products of an exceptional, almost magical, quality.
          </p>

          <p className="mt-8 text-[18px] leading-[1.5] text-[#8a8f98] lg:mt-6 lg:text-[15px] lg:leading-[24px]">
            It’s difficult to describe this quality with words and impossible to measure it in
            numbers, but you can feel it when it’s there. You know it when you experience it. To
            bring back this level of quality, we are building a tool that empowers product teams to
            do their best work. A tool with unparalleled speed, focus, and design.
          </p>

          <p className="mt-8 text-[18px] leading-[1.5] text-[#8a8f98] lg:text-[15px] lg:leading-[24px]">
            Building this tool requires a team of talented individuals who care deeply about the
            quality of their work, no matter if it’s engineering, design, or customer support. We
            are looking for people who share our passion for software craftsmanship and getting
            even the smallest details right. If that sounds like you, please reach out and join us
            on our quest.
          </p>

          <a
            href="#readme"
            className="mt-12 inline-flex items-center gap-1.5 font-mono text-[14px] font-semibold tracking-wide text-[#7b7ff6] transition-colors hover:text-[#a0a3ff] lg:mt-16"
          >
            <span aria-hidden="true">&gt;_</span> README
          </a>
        </div>
      </div>
    </section>
  );
}