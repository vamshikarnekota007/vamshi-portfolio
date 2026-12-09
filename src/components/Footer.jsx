import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#EAE8E2]/14 bg-[#0B0B0D] py-10 text-[#EAE8E2]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-tight text-[#F6F4EE]">
            Designed &amp; Built by Vamshi Karnekota
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-[#9E9B93] uppercase">
            &copy; {currentYear} {PERSONAL_INFO.displayName} · {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center border border-[#EAE8E2]/18 bg-[#121216] text-[#EAE8E2] transition-colors hover:border-[#F4C940] hover:text-[#F4C940]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center border border-[#EAE8E2]/18 bg-[#121216] text-[#EAE8E2] transition-colors hover:border-[#4C8BF5] hover:text-[#4C8BF5]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.emailHref}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center border border-[#EAE8E2]/18 bg-[#121216] text-[#EAE8E2] transition-colors hover:border-[#E04F3E] hover:text-[#E04F3E]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
