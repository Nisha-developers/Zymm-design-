const principles = [
  ["Ship early", "Simplify and ship smaller."],
  ["Build with users", "Listen carefully and understand their problems."],
  ["Know what good looks like", "Find and create good things. Know what needs to change to make it better."],
  ["Think in principles", "Not in playbooks."],
  ["Build things that last", "Put care into the foundation. Don’t make it a future person’s problem."],
  ["Avoid side quests", "Don’t fix every problem. Avoid adding unnecessary process or documents."],
  ["Say it as it is", "Get to the point and assume good intentions."],
  ["Keep the team small, do more with less", "We build better with fewer people. Wear multiple hats."],
  ["Hire the best people", "The best people hire the best people. Help recruit."],
  ["Create fans", "Build a community of people who use, love, and defend the product."],
  ["Fully remote", "The freedom to work remotely allows for more meaningful work."],
];

export default function PrinciplesList() {
  return (
    <section className="w-full bg-[#08090a] px-5 pb-20 md:px-10 lg:px-[76px] lg:pb-32">
      <ol className="flex flex-col gap-8 md:gap-0">
        {principles.map(([title, desc], i) => (
          <li
            key={title}
            className="grid grid-cols-1 gap-2 md:grid-cols-2 md:items-center md:gap-0 md:border-b md:border-white/[0.07] md:py-[26px] md:last:border-b-0"
          >
            <h3 className="text-[16px] font-semibold text-white md:text-[14px]">
              <span className="mr-2 font-mono text-white md:mr-3 md:font-normal md:text-[#6b6f76]">
                {String(i + 1).padStart(2, "0")}.
              </span>
              {title}
            </h3>
            <p className="text-[18px] leading-[1.5] text-[#8a8f98] md:text-[14px] md:leading-normal">
              {desc}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}