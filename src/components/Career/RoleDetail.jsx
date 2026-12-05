import { useLayoutEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ApplyForm from "./ApplyForm";
import { findRole, details } from "./careers";


const link =
  "text-[#d0d6e0] underline decoration-white/30 underline-offset-4 transition-colors hover:text-white";

const Block = ({ b }) => {
  switch (b.type) {
    case "h":
      return <h2 className="mt-12 text-[17px] font-semibold text-white lg:text-[15px]">{b.text}</h2>;
    case "p":
      return <p className="mt-6">{b.text}</p>;
    case "i":
      return <p className="mt-6 italic">{b.text}</p>;
    case "ul":
      return (
        <ul className="mt-6 list-disc space-y-2 pl-[19px] marker:text-[#62666d]">
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case "links":
      return (
        <ul className="mt-6 list-disc space-y-2 pl-[19px] marker:text-[#62666d]">
          {b.items.map(([pre, text]) => (
            <li key={text}>
              {pre}
              <a href="#" className={link}>
                {text}
              </a>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
};

export default function RoleDetail() {
  const { slug } = useParams();
  const role = findRole(slug);

  // always open at the top of the page
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [slug]);

  if (!role) {
    return (
      <div className="min-h-screen bg-[#08090a] text-white antialiased">
        <Navbar />
        <main className="px-5 py-32 md:px-10 lg:px-[76px]">
          <h1 className="text-[32px] font-medium">Role not found</h1>
          <Link to="/#roles" className="mt-4 inline-block text-[#7b7ff6]">
            ← Back to open roles
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const content = details[slug];

  return (
    <div className="min-h-screen bg-[#08090a] text-white antialiased">
      <Navbar />

      <main className="px-5 pb-20 pt-10 md:px-10 lg:px-[76px] lg:pb-[150px] lg:pt-[70px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-0">
          {/* Left: sticky role info */}
          <aside className="lg:sticky lg:top-[100px]">
            <p className="text-[13px] text-[#8a8f98]">
              <Link to="/#roles" className="hover:text-white">
                Careers
              </Link>{" "}
              / {role.dept}
            </p>
            <h1 className="mt-3 text-[38px] font-medium leading-[1.05] tracking-[-0.03em] text-white md:text-[48px]">
              {role.title}
            </h1>
            <p className="mt-5 text-[15px] text-[#8a8f98]">Full-time ({role.location})</p>
            <a
              href="#apply"
              className="mt-8 inline-block rounded-full bg-[#e6e6e6] px-4 py-1.5 text-[13px] font-medium text-[#08090a] transition-colors hover:bg-white"
            >
              Apply
            </a>
          </aside>

          {/* Right: content */}
          <div className="max-w-[560px] lg:max-w-[535px] lg:pl-[30px]">
            <div className="text-[18px] leading-[1.5] text-[#8a8f98] lg:text-[15px] lg:leading-[24px]">
              {content ? (
                <>
                  <p className="text-[24px] leading-[1.35] text-[#d0d6e0]">{content.lead}</p>
                  {content.blocks.map((b, i) => (
                    <Block key={i} b={b} />
                  ))}
                </>
              ) : (
                <p className="text-[24px] leading-[1.35] text-[#d0d6e0]">
                  Details for this role are coming soon.
                </p>
              )}

              <p className="mt-12 font-semibold text-white">
                A note on recruitment fraud:{" "}
                <em>
                  all official Linear hiring communication comes from an{" "}
                  <a href="#" className={`${link} text-white`}>@linear.app</a> email address, and
                  all open roles are listed at{" "}
                  <a href="#" className={`${link} text-white`}>linear.app/careers</a>. We never ask
                  candidates for payment or financial information. Suspicious messages can be
                  reported to <a href="#" className={`${link} text-white`}>security@linear.app</a>.
                </em>
              </p>

              <p className="mt-6 italic">
                Linear is an equal opportunity employer. We do not discriminate based on race,
                color, religion, gender identity or expression, sexual orientation, national
                origin, age, disability, veteran status, or any other protected characteristic
                under applicable law.
              </p>
            </div>

            <div className="mt-10">
              <ApplyForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}