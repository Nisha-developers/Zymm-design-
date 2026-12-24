import React from 'react';
import { Globe } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/footerData';

function XIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function DiscordIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 w-full bg-[#06070b] pt-6 pb-14 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Top subtle divider line */}
        <div className="h-px w-full bg-white/[0.08]" />

        <div className="pt-12 flex flex-col gap-10 lg:flex-row lg:items-stretch lg:justify-between lg:gap-12">
          {/* Brand Tagline + Legal */}
          <div className="flex flex-col justify-between gap-7 lg:w-[290px] lg:shrink-0">
            <h2 className="bg-gradient-to-br from-slate-300 via-slate-100 to-[#b8cae6] bg-clip-text text-xl font-normal leading-snug tracking-tight text-transparent sm:text-[22px]">
              Digital Dollars
              <br />
              for the Internet Economy
            </h2>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <span>© 2026 Ethena</span>
              <button
                type="button"
                className="transition hover:text-slate-200"
              >
                Cookie settings
              </button>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid flex-1 grid-cols-3 gap-6 sm:gap-10 lg:max-w-lg lg:gap-12">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="bg-gradient-to-r from-slate-200 to-[#9db4d8] bg-clip-text text-sm font-medium text-transparent">
                  {col.title}
                </h3>

                <ul className="mt-5 flex flex-col gap-4">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-400 transition hover:text-slate-100"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 pt-2 text-slate-400 lg:items-start lg:justify-end lg:pt-0">
            <a
              href="#x"
              aria-label="X"
              className="transition hover:text-white"
            >
              <XIcon className="h-4 w-4" />
            </a>
            <a
              href="#website"
              aria-label="Website"
              className="transition hover:text-white"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="#discord"
              aria-label="Discord"
              className="transition hover:text-white"
            >
              <DiscordIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}