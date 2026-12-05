const groups = [
  {
    name: "Sales",
    roles: [
      ["Account Executive, Enterprise", "Singapore"],
      ["Account Executive, Growth", "Singapore"],
      ["Customer Success Manager, APAC", "Singapore"],
      ["Sales Enablement", "North America"],
      ["Solutions Engineer, APAC", "Singapore"],
    ],
  },
  {
    name: "Creative Studio",
    roles: [
      ["Creative Producer", "Europe, North America"],
      ["Production Designer", "Europe, North America"],
    ],
  },
  {
    name: "Operations",
    roles: [["Deal Desk", "North America"]],
  },
  {
    name: "Marketing",
    roles: [
      ["Developer Relations", "Europe, North America"],
      ["Field Marketing Manager", "North America"],
      ["Field Marketing Manager, Europe", "Europe"],
    ],
  },
  {
    name: "Design",
    roles: [
      ["Mobile Product Designer", "North America"],
      ["Senior / Staff Product Designer", "North America"],
    ],
  },
  {
    name: "Engineering",
    roles: [
      ["Product Engineer", "North America"],
      ["Senior / Staff Fullstack Engineer", "Europe, North America"],
      ["Senior / Staff Product Engineer", "Europe, North America"],
      ["Senior / Staff Product Engineer, Applied AI", "North America"],
    ],
  },
  {
    name: "Product Management",
    roles: [
      ["Product Manager", "Europe, North America"],
      ["Product Marketing Manager", "London, North America"],
    ],
  },
  {
    name: "Customer Experience",
    roles: [
      ["Product Support Specialist, APAC", "Australia, Singapore"],
      ["Product Support Specialist, Eastern/Central Time", "North America"],
      ["Product Support Specialist, Pacific/Mountain Time", "North America"],
    ],
  },
];

export default function OpenRoles() {
  return (
    <section
      id="roles"
      className="w-full bg-[#08090a] px-5 pb-[90px] pt-16 md:px-10 md:pt-24 lg:px-[76px] lg:pb-[190px] lg:pt-[150px]"
    >
      <h2 className="text-[26px] font-medium leading-tight tracking-[-0.02em] text-white md:text-[32px] lg:text-[48px] lg:tracking-[-0.03em]">
        Open roles
      </h2>

      <div className="mt-8 flex flex-col gap-8 md:mt-14 md:gap-10">
        {groups.map((group) => (
          <div key={group.name}>
            <h3 className="text-[14px] text-[#62666d] md:border-b md:border-white/[0.07] md:pb-[22px] md:pt-2 md:text-[13px]">
              {group.name}
            </h3>

            <ul className="mt-4 flex flex-col gap-6 md:mt-0 md:gap-0">
              {group.roles.map(([title, location]) => (
                <li key={title} className="md:border-b md:border-white/[0.07]">
                  <a
                    href="#"
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-4 md:grid-cols-[50%_1fr_auto] md:py-[26px]"
                  >
                    <span className="text-[16px] font-semibold text-[#e6e8ec] md:text-[14px]">
                      {title}
                    </span>

                    <span className="col-start-1 row-start-2 mt-1 text-[16px] text-[#8a8f98] md:col-start-2 md:row-start-1 md:mt-0 md:text-[14px]">
                      {location}
                    </span>

                    <span
                      className="col-start-2 row-span-2 row-start-1 text-[#62666d] md:col-start-3 md:row-span-1 md:text-[14px] md:text-[#7b7ff6] md:group-hover:text-[#a0a3ff]"
                      aria-label="Learn more"
                    >
                      <span className="md:hidden" aria-hidden="true">→</span>
                      <span className="hidden md:inline">Learn more</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}