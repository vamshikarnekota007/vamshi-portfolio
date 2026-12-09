import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GROUP_COLOR = {
  yellow: 'bg-[#F4C940]',
  blue: 'bg-[#4C8BF5]',
  red: 'bg-[#E04F3E]',
};

export default function Skills() {
  const skillsRef = useRef(null);
  const [activeGroupId, setActiveGroupId] = useState('all');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.skill-row-reveal',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.skills-matrix',
              start: 'top 80%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: skillsRef }
  );

  const visibleGroups =
    activeGroupId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroupId);

  return (
    <section
      id="skills"
      ref={skillsRef}
      className="relative border-b border-[#EAE8E2]/14 bg-[#0B0B0D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E2]/14 pb-5 font-mono text-xs tracking-[0.2em] uppercase">
          <span className="text-[#4C8BF5]">CHAPTER 03 // TECHNICAL CAPABILITIES</span>
          <span className="text-[#9E9B93]">6 ARCHITECTURAL GROUPS</span>
        </div>

        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] text-[#F6F4EE] sm:text-5xl">
            Structured across backend, frontend &amp; persistence.
          </h2>

          {/* Interactive Group Filter (Framer Motion owned) */}
          <div
            role="tablist"
            aria-label="Filter skill groups"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroupId === 'all'}
              onClick={() => setActiveGroupId('all')}
              className={`relative px-3 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                activeGroupId === 'all'
                  ? 'text-[#0B0B0D]'
                  : 'border border-[#EAE8E2]/18 text-[#9E9B93] hover:text-[#EAE8E2]'
              }`}
            >
              {activeGroupId === 'all' && (
                <motion.span
                  layoutId="skillFilterActive"
                  className="absolute inset-0 bg-[#F4C940]"
                />
              )}
              <span className="relative z-10 font-semibold">All</span>
            </button>

            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeGroupId === group.id}
                onClick={() => setActiveGroupId(group.id)}
                className={`relative px-3 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                  activeGroupId === group.id
                    ? 'text-[#0B0B0D]'
                    : 'border border-[#EAE8E2]/18 text-[#9E9B93] hover:text-[#EAE8E2]'
                }`}
              >
                {activeGroupId === group.id && (
                  <motion.span
                    layoutId="skillFilterActive"
                    className="absolute inset-0 bg-[#F4C940]"
                  />
                )}
                <span className="relative z-10 font-semibold">{group.code}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Ruled Matrix */}
        <div className="skills-matrix divide-y divide-[#EAE8E2]/14 border-y border-[#EAE8E2]/14">
          {visibleGroups.map((group) => (
            <article
              key={group.id}
              className="skill-row-reveal grid gap-6 py-7 transition-colors hover:bg-[#121216]/70 lg:grid-cols-12 lg:items-center lg:px-4"
            >
              <div className="flex items-start gap-4 lg:col-span-4">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-3 w-3 shrink-0 ${GROUP_COLOR[group.accent]}`}
                />
                <div>
                  <span className="font-mono text-[11px] tracking-wider text-[#9E9B93]">
                    {group.code}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-[#F6F4EE]">
                    {group.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#9E9B93] lg:col-span-3">
                {group.role}
              </p>

              <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border border-[#EAE8E2]/18 bg-[#121216] px-3 py-1.5 font-mono text-xs text-[#EAE8E2]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
