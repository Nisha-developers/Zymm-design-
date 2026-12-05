import { useState } from "react";

const input =
  "h-[42px] w-full rounded-md border border-white/[0.1] bg-transparent px-3.5 text-[15px] text-white placeholder:text-[#4d5058] outline-none transition-colors focus:border-[#6366d1]";

const Req = () => <span className="ml-0.5 text-[#7b7ff6]">*</span>;

const Label = ({ children, required, hint }) => (
  <div className="mb-2.5">
    <label className="text-[15px] font-medium leading-snug text-white">
      {children}
      {required && <Req />}
    </label>
    {hint && <p className="mt-1 text-[14px] text-[#8a8f98]">{hint}</p>}
  </div>
);

const Segmented = ({ options, value, onChange, big }) => (
  <div className="grid grid-cols-2 overflow-hidden rounded-md border border-white/[0.1]">
    {options.map((o, i) => (
      <button
        key={o}
        type="button"
        onClick={() => onChange(o)}
        className={`${big ? "py-3.5" : "py-3"} text-[14px] font-semibold transition-colors ${
          i === 0 ? "" : "border-l border-white/[0.1]"
        } ${value === o ? "bg-[#26272b] text-white" : "text-[#62666d] hover:text-white"}`}
      >
        {o}
      </button>
    ))}
  </div>
);

const FileButton = ({ children, className }) => (
  <label className={`cursor-pointer ${className}`}>
    {children}
    <input type="file" className="sr-only" />
  </label>
);

export default function ApplyForm({ id = "apply" }) {
  const [region, setRegion] = useState("Europe");
  const [tz, setTz] = useState("");

  return (
    <form
      id={id}
      onSubmit={(e) => e.preventDefault()}
      className="scroll-mt-28 rounded-lg border border-white/[0.08] p-5 md:p-6"
    >
      <h3 className="text-[17px] font-semibold text-white">Where are you applying from?</h3>
      <div className="mt-4">
        <Segmented options={["Europe", "North America"]} value={region} onChange={setRegion} big />
      </div>

      {/* Autofill */}
      <div className="mt-6 flex items-center justify-between gap-3 rounded-lg border border-white/[0.1] p-4">
        <div>
          <div className="flex items-center gap-2.5 text-[15px] font-semibold text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7b7ff6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 4 5 5L9 20l-5-5L15 4Z" />
              <path d="M5 3v3M3.5 4.5h3M19 15v3M17.5 16.5h3" />
            </svg>
            Autofill from resume
          </div>
          <p className="mt-1.5 text-[14px] leading-snug text-[#d0d6e0]">
            Upload your resume here to autofill key application fields.
          </p>
        </div>
        <FileButton className="shrink-0 rounded-full border border-[#5b5ec7] px-4 py-2 text-[14px] font-semibold text-[#7b7ff6] transition-colors hover:bg-[#5b5ec7]/10">
          Upload file
        </FileButton>
      </div>

      <div className="mt-7 space-y-7">
        <div>
          <Label required>Name</Label>
          <input className={input} placeholder="Type here..." />
        </div>

        <div>
          <Label required>Email</Label>
          <input type="email" className={input} placeholder="hello@example.com..." />
        </div>

        <div>
          <Label required>Resume</Label>
          <FileButton className="flex h-[46px] items-center justify-center gap-2 rounded-full border border-white/[0.1] text-[15px] font-semibold text-white transition-colors hover:border-white/30">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" />
            </svg>
            Upload File
          </FileButton>
        </div>

        <div>
          <Label hint="Tell us why you want to join our team!">Cover letter</Label>
          <textarea
            placeholder="Type here..."
            className="h-[110px] w-full resize-y rounded-md border border-white/[0.1] bg-transparent px-3.5 py-3 text-[15px] text-white placeholder:text-[#4d5058] outline-none focus:border-[#6366d1]"
          />
        </div>

        <div className="pt-4">
          <h4 className="border-b border-white/[0.08] pb-3 text-[20px] font-semibold text-white">Links</h4>
          <div className="mt-7">
            <Label hint="Please provide a link to your LinkedIn profile.">LinkedIn profile</Label>
            <input className={input} placeholder="Type here..." />
          </div>
        </div>

        <div>
          <Label required>Are you based in a US or EU equivalent timezone?</Label>
          <Segmented options={["Yes", "No"]} value={tz} onChange={setTz} />
        </div>

        <div>
          <Label required>What country are you based in?</Label>
          <input className={input} placeholder="Type here..." />
        </div>

        <div>
          <Label>Has someone at Linear referred you for this role? If so, please include their name here:</Label>
          <input className={input} placeholder="Type here..." />
        </div>

        <button
          type="submit"
          className="flex h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[#6366d1] text-[15px] font-semibold text-white transition-colors hover:bg-[#7376e0]"
        >
          Submit Application
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.7 2.3a1 1 0 0 0-1-.2L2.6 9.4a1 1 0 0 0 .1 1.9l6.9 2.4 2.4 6.9a1 1 0 0 0 1.9.1l7.3-18.1a1 1 0 0 0-.2-1.1Zm-8 14.3-1.4-4 6.2-6.2-4.8 10.2Z" />
          </svg>
        </button>
      </div>
    </form>
  );
}