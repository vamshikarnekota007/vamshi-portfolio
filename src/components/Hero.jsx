import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO, PORTRAIT_CONFIG } from '../data/portfolioData';
import FlashlightReveal from './FlashlightReveal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Renders the supplied portrait when configured, or an editorial archival dossier plate
 * when no portrait file has been supplied yet (preventing broken img states or fake avatars).
 */
function PortraitStage({ isRevealedLayer = false }) {
  const [srcIndex, setSrcIndex] = useState(0);
  const candidates = [PORTRAIT_CONFIG.src, PORTRAIT_CONFIG.fallbackSrc].filter(Boolean);
  const activeSrc = candidates[srcIndex] ?? '';
  const hasPortrait = Boolean(activeSrc);

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden border ${
        isRevealedLayer
          ? 'border-[#F4C940] bg-[#141418]'
          : 'border-[#EAE8E2]/20 bg-[#121216]'
      }`}
    >
      {/* Subtle VOX Editorial Backdrop Behind Cutout */}
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-8 bottom-16 rounded-full blur-2xl transition-opacity ${
          isRevealedLayer
            ? 'bg-[radial-gradient(circle,rgba(244,201,64,0.28)_0%,rgba(76,139,245,0.12)_52%,transparent_75%)] opacity-100'
            : 'bg-[radial-gradient(circle,rgba(234,232,226,0.1)_0%,transparent_72%)] opacity-80'
        }`}
      />
      {/* Editorial Focal Crosshair & Oversized Background Monogram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-7 right-6 font-serif text-7xl leading-none select-none italic sm:text-8xl"
        style={{
          color: isRevealedLayer ? 'rgba(244, 201, 64, 0.16)' : 'rgba(234, 232, 226, 0.05)',
        }}
      >
        VK
      </div>

      {/* Editorial Corner Crop Marks */}
      <span
        aria-hidden="true"
        className={`absolute top-3 left-3 z-20 h-3 w-3 border-t border-l ${
          isRevealedLayer ? 'border-[#F4C940]' : 'border-[#EAE8E2]/45'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-3 right-3 z-20 h-3 w-3 border-t border-r ${
          isRevealedLayer ? 'border-[#F4C940]' : 'border-[#EAE8E2]/45'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l ${
          isRevealedLayer ? 'border-[#F4C940]' : 'border-[#EAE8E2]/45'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute right-3 bottom-3 z-20 h-3 w-3 border-r border-b ${
          isRevealedLayer ? 'border-[#F4C940]' : 'border-[#EAE8E2]/45'
        }`}
      />

      {hasPortrait ? (
        <>
          <img
            src={activeSrc}
            alt={PORTRAIT_CONFIG.alt}
            width={860}
            height={1024}
            decoding="async"
            fetchPriority={isRevealedLayer ? 'low' : 'high'}
            onError={() => setSrcIndex((prev) => prev + 1)}
            className={`relative z-10 h-full w-full object-cover object-top pt-4 transition-all ${
              isRevealedLayer
                ? 'contrast-108 brightness-105 saturate-105 grayscale-0'
                : 'contrast-115 brightness-92 grayscale'
            }`}
          />
          {/* Smooth bottom editorial gradient fade into frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-2/5 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/65 to-transparent"
          />
        </>
      ) : (
        /* Editorial Archival Identity Plate (zero broken image, zero fake person photo) */
        <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#EAE8E2]/14 pb-3 font-mono text-[10px] tracking-[0.2em] uppercase">
            <span className={isRevealedLayer ? 'text-[#F4C940]' : 'text-[#9E9B93]'}>
              ARCHIVE // {PERSONAL_INFO.initials}
            </span>
            <span className={isRevealedLayer ? 'text-[#E04F3E]' : 'text-[#9E9B93]'}>
              2020–2026
            </span>
          </div>

          <div className="my-auto py-4">
            <p
              className={`font-serif text-6xl leading-none italic sm:text-7xl ${
                isRevealedLayer ? 'text-[#F4C940]' : 'display-stroke'
              }`}
            >
              VK
            </p>
            <div className="mt-5 space-y-2 border-l-2 border-[#EAE8E2]/20 pl-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#9E9B93] uppercase">
                Verified Dossier
              </p>
              <p className="font-display text-lg font-bold text-[#EAE8E2]">
                {PERSONAL_INFO.displayName}
              </p>
              <p className="text-xs leading-relaxed text-[#9E9B93]">
                B.Tech CSE · GITAM University
                <br />
                Creator of MarketMind AI
              </p>
            </div>
          </div>

          <div
            className={`border-t pt-3 font-mono text-[10px] leading-relaxed ${
              isRevealedLayer
                ? 'border-[#F4C940]/40 text-[#F4C940]'
                : 'border-[#EAE8E2]/12 text-[#9E9B93]'
            }`}
          >
            {isRevealedLayer ? (
              <span>
                [ANNOTATION] PORTRAIT SLOT CONFIGURED AT{' '}
                <code className="underline">PORTRAIT_CONFIG.src</code>
              </span>
            ) : (
              <span>PORTRAIT PLATE · HYDERABAD, IN</span>
            )}
          </div>
        </div>
      )}

      {/* Editorial VOX-style annotations revealed under torchlight */}
      {isRevealedLayer && (
        <div className="pointer-events-none absolute inset-x-4 bottom-12 z-20 space-y-2">
          <div className="inline-block bg-[#F4C940] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#0B0B0D] uppercase">
            JAVA · SPRING BOOT · REACT.JS · MONGODB
          </div>
          <div className="block w-fit border border-[#E04F3E] bg-[#0B0B0D]/90 px-2.5 py-1 font-mono text-[10px] text-[#EAE8E2]">
            ID: FSP/2026/11/10516029 · GOLD (100%)
          </div>
        </div>
      )}

      {/* Bottom Figure Caption Bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between border-t border-[#EAE8E2]/15 bg-[#0B0B0D]/90 px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] uppercase">
        <span className={isRevealedLayer ? 'text-[#F4C940]' : 'text-[#EAE8E2]/80'}>
          {PORTRAIT_CONFIG.caption}
        </span>
        <span className="text-[#E04F3E]">●</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.hero-rule',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.7, stagger: 0.08 }
        )
          .fromTo(
            '.hero-caption',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
            '-=0.45'
          )
          .fromTo(
            '.hero-headline-line',
            { clipPath: 'inset(0 0 100% 0)', y: 26 },
            { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.75, stagger: 0.12 },
            '-=0.35'
          )
          .fromTo(
            '.hero-portrait-frame',
            { clipPath: 'inset(12% 0 12% 0)', opacity: 0 },
            { clipPath: 'inset(0% 0 0% 0)', opacity: 1, duration: 0.85 },
            '-=0.65'
          )
          .fromTo(
            '.hero-cta-group',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55 },
            '-=0.4'
          );

        // Subtle documentary scroll parallax on portrait frame
        gsap.to('.hero-portrait-parallax', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRootRef }
  );

  const renderHeroStage = (isRevealedLayer) => (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left Oversized Editorial Typography */}
      <div className="lg:col-span-7">
        <div className="hero-caption mb-5 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${
              isRevealedLayer
                ? 'bg-[#F4C940] font-semibold text-[#0B0B0D]'
                : 'border border-[#EAE8E2]/20 bg-[#121216] text-[#EAE8E2]'
            }`}
          >
            <MapPin className="h-3 w-3" aria-hidden="true" />
            <span>{PERSONAL_INFO.location}</span>
          </span>
          <span className={isRevealedLayer ? 'text-[#F4C940]' : 'text-[#9E9B93]'}>
            EDITION 2026 · CSE GRADUATE
          </span>
        </div>

        <div className="hero-rule mb-6 h-px w-full bg-[#EAE8E2]/16" />

        <p
          className={`hero-caption font-mono text-xs tracking-[0.22em] uppercase sm:text-sm ${
            isRevealedLayer ? 'text-[#F4C940]' : 'text-[#E04F3E]'
          }`}
        >
          {PERSONAL_INFO.greeting}
        </p>

        <h1 className="mt-3 font-display text-[3rem] leading-[0.95] font-bold tracking-[-0.04em] sm:text-[4.5rem] lg:text-[5.25rem]">
          <span className="hero-headline-line block text-[#F6F4EE]">
            {PERSONAL_INFO.firstName}
          </span>
          <span
            className={`hero-headline-line mt-1 block ${
              isRevealedLayer ? 'text-[#F4C940]' : 'display-stroke'
            }`}
          >
            {PERSONAL_INFO.lastName}
          </span>
        </h1>

        {/* Editorial Role Strip + Annotations */}
        <div className="hero-caption mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[#EAE8E2]/14 py-3.5">
          {PERSONAL_INFO.roles.map((role, index) => (
            <span key={role} className="inline-flex items-center gap-3">
              <span
                className={`font-display text-sm font-semibold tracking-wide sm:text-base ${
                  isRevealedLayer ? 'text-[#F4C940]' : 'text-[#EAE8E2]'
                }`}
              >
                {role}
              </span>
              {index < PERSONAL_INFO.roles.length - 1 && (
                <span
                  className={isRevealedLayer ? 'text-[#E04F3E]' : 'text-[#4C8BF5]'}
                  aria-hidden="true"
                >
                  /
                </span>
              )}
            </span>
          ))}
        </div>

        <p className="hero-caption mt-6 max-w-xl text-base leading-relaxed text-[#EAE8E2]/82 sm:text-lg">
          {PERSONAL_INFO.heroIntro}
        </p>

        {/* Documentary Annotation Strip visible under torchlight */}
        <div
          className={`mt-5 flex flex-wrap gap-2 font-mono text-[11px] transition-opacity ${
            isRevealedLayer ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="border border-[#F4C940] bg-[#0B0B0D] px-2.5 py-1 text-[#F4C940]">
            [NOTE 01] MARKETMIND AI: WAC &amp; 6% ALERT ENGINE
          </span>
          <span className="border border-[#4C8BF5] bg-[#0B0B0D] px-2.5 py-1 text-[#EAE8E2]">
            [NOTE 02] JAVA · SPRING BOOT · REACT · MONGODB
          </span>
        </div>
      </div>

      {/* Right Art-Directed Portrait / Archival Dossier Composition */}
      <div className="hero-portrait-parallax lg:col-span-5">
        <div className="hero-portrait-frame mx-auto max-w-sm lg:ml-auto lg:max-w-none">
          <PortraitStage isRevealedLayer={isRevealedLayer} />
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="hero"
      ref={heroRootRef}
      className="relative overflow-hidden border-b border-[#EAE8E2]/14 bg-[#0B0B0D] pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Interactive Signature Flashlight Reveal */}
        <FlashlightReveal
          radius={260}
          initialX="64%"
          initialY="44%"
          label="Torchlight"
          className="rounded-none"
          baseLayer={renderHeroStage(false)}
          revealedLayer={renderHeroStage(true)}
        />

        {/* Always-Interactive Primary CTAs & Verified Links (Framer Motion owned) */}
        <div className="hero-cta-group mt-8 flex flex-col justify-between gap-6 border-t border-[#EAE8E2]/14 pt-7 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#project"
              className="group inline-flex items-center gap-2.5 bg-[#F4C940] px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-[#0B0B0D] uppercase transition-colors hover:bg-[#EAE8E2]"
            >
              <span>Explore Case Study</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFilename}
              className="inline-flex items-center gap-2.5 border border-[#EAE8E2]/25 bg-[#121216] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#EAE8E2] uppercase transition-colors hover:border-[#F4C940] hover:text-[#F4C940]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 border border-[#EAE8E2]/18 bg-[#121216] px-3.5 py-2.5 font-mono text-[11px] text-[#EAE8E2] transition-colors hover:border-[#F4C940] hover:text-[#F4C940]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 border border-[#EAE8E2]/18 bg-[#121216] px-3.5 py-2.5 font-mono text-[11px] text-[#EAE8E2] transition-colors hover:border-[#4C8BF5] hover:text-[#4C8BF5]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              href={PERSONAL_INFO.emailHref}
              aria-label="Send email to Vamshi Karnekota"
              className="inline-flex items-center gap-2 border border-[#EAE8E2]/18 bg-[#121216] px-3.5 py-2.5 font-mono text-[11px] text-[#EAE8E2] transition-colors hover:border-[#E04F3E] hover:text-[#E04F3E]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
