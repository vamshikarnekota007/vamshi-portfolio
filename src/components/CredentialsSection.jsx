import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CredentialsSection() {
  const credRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.cred-item',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: credRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: credRef }
  );

  return (
    <section
      id="credentials"
      ref={credRef}
      className="relative bg-[#121216] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E2]/14 pb-5 font-mono text-xs tracking-[0.2em] uppercase">
          <span className="text-[#E04F3E]">CHAPTER 04 // EDUCATION &amp; CREDENTIALS</span>
          <span className="text-[#9E9B93]">VERIFIED RECORD</span>
        </div>

        <div className="grid gap-14 lg:grid-cols-12">
          {/* Education Ledger */}
          <div id="education" className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#F4C940] uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Academic Record</span>
            </div>

            <div className="space-y-5">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.id}
                  className="cred-item border border-[#EAE8E2]/16 bg-[#0B0B0D] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#F4C940]">{edu.period}</span>
                    <span className="border border-[#EAE8E2]/20 px-2 py-0.5 text-[#EAE8E2]">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#F6F4EE]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[#9E9B93]">{edu.institution}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications Ledger */}
          <div id="certifications" className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#4C8BF5] uppercase">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Certifications</span>
            </div>

            <div className="divide-y divide-[#EAE8E2]/14 border-y border-[#EAE8E2]/14">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.id}
                  className="cred-item flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F6F4EE]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#9E9B93]">{cert.issuer}</p>
                    {cert.credentialId && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#EAE8E2]/70">
                        Credential ID: {cert.credentialId}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <span
                      className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                        cert.accent === 'yellow'
                          ? 'bg-[#F4C940] text-[#0B0B0D]'
                          : 'bg-[#4C8BF5] text-[#0B0B0D]'
                      }`}
                    >
                      {cert.badge}
                    </span>
                    {cert.date && (
                      <span className="font-mono text-[11px] text-[#9E9B93]">
                        {cert.date}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
