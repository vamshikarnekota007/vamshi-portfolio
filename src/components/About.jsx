import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ABOUT_CHAPTERS, PERSONAL_INFO, PORTRAIT_CONFIG } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CHAPTER_MARKERS = {
  yellow: 'bg-[#F4C940] text-[#0B0B0D]',
  blue: 'bg-[#4C8BF5] text-[#0B0B0D]',
  red: 'bg-[#E04F3E] text-[#F6F4EE]',
};

export default function About() {
  const aboutRef = useRef(null);
  const [thumbSrc, setThumbSrc] = useState(PORTRAIT_CONFIG.src);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.about-reveal',
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: aboutRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: aboutRef }
  );

  return (
    <section
      id="about"
      ref={aboutRef}
      className="relative border-b border-[#EAE8E2]/14 bg-[#121216] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E2]/14 pb-5 font-mono text-xs tracking-[0.2em] uppercase">
          <span className="text-[#F4C940]">CHAPTER 02 // PROFILE &amp; APPROACH</span>
          <span className="text-[#9E9B93]">{PERSONAL_INFO.location}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Editorial Summary Pull-Quote */}
          <div className="about-reveal lg:col-span-6">
            <h2 className="font-display text-3xl leading-tight font-bold tracking-[-0.03em] text-[#F6F4EE] sm:text-5xl">
              Built on fundamentals.{' '}
              <span className="font-serif font-normal text-[#F4C940] italic">
                Driven by practical software.
              </span>
            </h2>

            <blockquote className="mt-8 border-l-2 border-[#F4C940] pl-6 text-base leading-relaxed text-[#EAE8E2]/88 sm:text-lg sm:leading-8">
              {PERSONAL_INFO.aboutSummary}
            </blockquote>

            <div className="mt-8 flex items-center gap-4 border-t border-[#EAE8E2]/12 pt-6">
              <div className="h-14 w-14 shrink-0 overflow-hidden border border-[#EAE8E2]/25 bg-[#0B0B0D]">
                <img
                  src={thumbSrc}
                  alt={PORTRAIT_CONFIG.alt}
                  width={860}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  onError={() => {
                    if (thumbSrc !== PORTRAIT_CONFIG.fallbackSrc) {
                      setThumbSrc(PORTRAIT_CONFIG.fallbackSrc);
                    }
                  }}
                  className="h-full w-full object-cover object-top pt-1 grayscale contrast-115"
                />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#F6F4EE]">
                  {PERSONAL_INFO.displayName}
                </p>
                <p className="font-mono text-[11px] tracking-wider text-[#9E9B93] uppercase">
                  B.Tech CSE · GITAM University · {PERSONAL_INFO.location}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Editorial Chapters */}
          <div className="space-y-6 lg:col-span-6">
            {ABOUT_CHAPTERS.map((chapter) => (
              <article
                key={chapter.index}
                className="about-reveal border border-[#EAE8E2]/14 bg-[#0B0B0D] p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase ${
                      CHAPTER_MARKERS[chapter.accent] ?? CHAPTER_MARKERS.yellow
                    }`}
                  >
                    {chapter.index}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#F6F4EE]">
                    {chapter.heading}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9E9B93] sm:text-base">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
