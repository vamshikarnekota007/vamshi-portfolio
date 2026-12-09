import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * 5 irregular hand-drawn string paths running from the pinched fingers (~182, 226)
 * up-right to staggered anchor points along the left/bottom rim of the pill button.
 */
const STRING_PATHS = [
  {
    id: 'str-1',
    d: 'M 180 222 C 216 186, 246 146, 294 110',
    width: 1.45,
    swayY: -3.5,
    duration: 2.9,
  },
  {
    id: 'str-2',
    d: 'M 184 226 C 224 198, 258 164, 304 123',
    width: 1.2,
    swayY: 2.8,
    duration: 3.3,
  },
  {
    id: 'str-3',
    d: 'M 186 230 C 236 212, 276 175, 326 132',
    width: 1.55,
    swayY: -2.4,
    duration: 2.6,
  },
  {
    id: 'str-4',
    d: 'M 182 234 C 242 228, 304 188, 358 136',
    width: 1.15,
    swayY: 3.4,
    duration: 3.5,
  },
  {
    id: 'str-5',
    d: 'M 176 236 C 254 242, 336 202, 396 138',
    width: 1.35,
    swayY: -2.8,
    duration: 3.1,
  },
];

const INITIAL_PROJECT_FORM = {
  name: '',
  email: '',
  message: '',
};

export default function CollaborateSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const triggerBtnRef = useRef(null);
  const closeOverlayBtnRef = useRef(null);

  const [overlayOpen, setOverlayOpen] = useState(false);
  const [showProjectComposer, setShowProjectComposer] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [formValues, setFormValues] = useState(INITIAL_PROJECT_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [draftNotice, setDraftNotice] = useState(null);

  // Framer Motion 3D tilt + glossy sweep tracking on the glossy pill button
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springConfig = { stiffness: 260, damping: 22 };
  const rotateX = useSpring(pointerY, springConfig);
  const rotateY = useSpring(pointerX, springConfig);
  const glareGradient = useMotionTemplate`radial-gradient(circle 120px at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), transparent 70%)`;

  const handlePillPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    pointerX.set((relX - 0.5) * 14);
    pointerY.set((0.5 - relY) * 12);
    glareX.set(relX * 100);
    glareY.set(relY * 100);
  };

  const handlePillPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  // GSAP + ScrollTrigger: SVG string draw, hand entrance, organic sway & restrained pointer tension
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const stringEls = gsap.utils.toArray('.collab-string-path');

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        stringEls.forEach((pathEl) => {
          const length = pathEl.getTotalLength();
          gsap.set(pathEl, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        const entranceTl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        entranceTl
          .fromTo(
            '#collab-hand-group',
            { opacity: 0, x: -16, y: 18 },
            { opacity: 1, x: 0, y: 0, duration: 0.75, ease: 'power3.out' }
          )
          .to(
            stringEls,
            {
              strokeDashoffset: 0,
              duration: 0.9,
              stagger: 0.1,
              ease: 'power2.inOut',
            },
            '-=0.45'
          )
          .fromTo(
            '.collab-button-anchor',
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
            '-=0.55'
          );

        // Gentle organic sway on strings & subtle pulling motion on hand
        stringEls.forEach((pathEl, idx) => {
          const cfg = STRING_PATHS[idx];
          gsap.to(pathEl, {
            y: cfg ? cfg.swayY : 2.5,
            duration: cfg ? cfg.duration : 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: idx * 0.18,
          });
        });

        gsap.to('#collab-hand-group', {
          x: -3.5,
          y: 3,
          rotation: -1.2,
          transformOrigin: '60px 330px',
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Restrained pointer-reactive tension inside the ivory stage
        const quickHandX = gsap.quickTo('#collab-hand-reactive', 'x', {
          duration: 0.55,
          ease: 'power2.out',
        });
        const quickHandY = gsap.quickTo('#collab-hand-reactive', 'y', {
          duration: 0.55,
          ease: 'power2.out',
        });

        const stageNode = stageRef.current;
        const onStagePointerMove = (e) => {
          if (!stageNode) return;
          const rect = stageNode.getBoundingClientRect();
          const dx = (e.clientX - rect.left) / rect.width - 0.5;
          const dy = (e.clientY - rect.top) / rect.height - 0.5;
          quickHandX(dx * -10);
          quickHandY(dy * 8);
        };

        const onStagePointerLeave = () => {
          quickHandX(0);
          quickHandY(0);
        };

        stageNode?.addEventListener('pointermove', onStagePointerMove);
        stageNode?.addEventListener('pointerleave', onStagePointerLeave);

        return () => {
          stageNode?.removeEventListener('pointermove', onStagePointerMove);
          stageNode?.removeEventListener('pointerleave', onStagePointerLeave);
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        stringEls.forEach((pathEl) => {
          gsap.set(pathEl, { strokeDasharray: 'none', strokeDashoffset: 0 });
        });
        gsap.set('#collab-hand-group', { opacity: 1, x: 0, y: 0 });
        gsap.set('.collab-button-anchor', { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Accessible dialog focus & Escape dismissal
  useEffect(() => {
    if (!overlayOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeOverlayBtnRef.current?.focus();
    }, 60);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOverlayOpen(false);
        setTimeout(() => triggerBtnRef.current?.focus(), 40);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [overlayOpen]);

  const closeOverlay = () => {
    setOverlayOpen(false);
    setTimeout(() => triggerBtnRef.current?.focus(), 40);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!formValues.name.trim()) errs.name = 'Please enter your name.';
    if (!formValues.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 10) {
      errs.message = 'Please enter a brief project note (10+ characters).';
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    const subject = `Project Collaboration Inquiry from ${formValues.name.trim()}`;
    const body = `Hi Vamshi,\n\n${formValues.message.trim()}\n\nFrom: ${formValues.name.trim()}\nEmail: ${formValues.email.trim()}`;
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setDraftNotice({
      mailtoUrl,
      text: `${subject}\n\n${body}`,
    });
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = async () => {
    if (!draftNotice) return;
    try {
      await navigator.clipboard.writeText(draftNotice.text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EAE8E2] py-24 text-[#111114] sm:py-32"
    >
      {/* Subtle warm editorial paper grain over ivory */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Chapter Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#111114]/18 pb-4 font-mono text-xs tracking-[0.2em] uppercase">
          <span className="font-semibold text-[#111114]">
            FINAL CHAPTER // HIRE ME &amp; COLLABORATE
          </span>
          <span className="text-[#4D4B45]">{PERSONAL_INFO.location}</span>
        </div>

        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[#111114] sm:text-5xl">
            Have a project or role in mind?{' '}
            <span className="font-serif font-normal italic">Pull the thread.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4D4B45] sm:text-base">
            Available for full-stack software engineering roles, Java backend development, and practical product builds.
          </p>
        </div>

        {/* Signature Interactive Stage: Hand + Irregular Strings + Glossy Pill Button */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-6 aspect-[4/3] w-full max-w-3xl select-none sm:aspect-[16/9]"
        >
          {/* Hand-drawn Black-and-White SVG Hand (below-left) & Irregular Black Strings */}
          <svg
            viewBox="0 0 680 400"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
          >
            <defs>
              {/* Soft paper drop shadow for hand & strings */}
              <filter id="inkShadow" x="-15%" y="-15%" width="140%" height="140%">
                <feDropShadow dx="2" dy="6" stdDeviation="4" floodColor="#111114" floodOpacity="0.14" />
              </filter>
            </defs>

            {/* 5 Thin Irregular Black Strings */}
            <g id="collab-strings-group">
              {STRING_PATHS.map((str) => (
                <path
                  key={str.id}
                  d={str.d}
                  fill="none"
                  stroke="#111114"
                  strokeWidth={str.width}
                  strokeLinecap="round"
                  className="collab-string-path"
                />
              ))}
            </g>

            {/* Hand-Drawn Black-and-White Inked Hand pulling strings from lower-left */}
            <g id="collab-hand-reactive">
              <g id="collab-hand-group" filter="url(#inkShadow)">
                {/* Forearm / Cuff entering from lower-left */}
                <path
                  d="M 12 396 L 78 334 C 90 322, 98 310, 108 294 L 154 328 C 142 344, 128 362, 102 396 Z"
                  fill="#F7F5EF"
                  stroke="#111114"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                {/* Shirt cuff line */}
                <path
                  d="M 46 364 C 66 346, 86 358, 102 378"
                  fill="none"
                  stroke="#111114"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Palm & Curled Fingers silhouette (Black-and-white editorial ink illustration) */}
                <path
                  d="M 105 296
                     C 98 278, 102 256, 118 242
                     C 130 230, 148 220, 166 214
                     C 175 211, 185 215, 186 224
                     C 186 232, 178 238, 169 240
                     C 162 242, 156 244, 152 248
                     C 164 246, 178 246, 188 252
                     C 195 256, 194 266, 184 270
                     C 172 274, 160 274, 152 276
                     C 164 277, 177 280, 183 288
                     C 188 295, 180 304, 168 304
                     C 158 304, 150 302, 145 303
                     C 155 307, 165 312, 166 320
                     C 167 328, 156 333, 144 330
                     C 130 326, 115 314, 105 296 Z"
                  fill="#FAF8F3"
                  stroke="#111114"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Pinched Thumb gripping the string bundle */}
                <path
                  d="M 134 252
                     C 146 236, 166 226, 180 229
                     C 188 231, 187 240, 176 245
                     C 162 251, 148 260, 138 270"
                  fill="#EFECE4"
                  stroke="#111114"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Inked anatomical palm, knuckle & hatching detail lines */}
                <path
                  d="M 122 288 C 132 280, 144 276, 154 276"
                  fill="none"
                  stroke="#111114"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 126 304 C 136 298, 146 297, 154 298"
                  fill="none"
                  stroke="#111114"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M 116 266 C 122 274, 125 286, 124 296"
                  fill="none"
                  stroke="#111114"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                {/* Fine ink hatching along wrist & lower palm */}
                <path
                  d="M 96 320 L 106 312 M 102 328 L 112 319 M 110 335 L 119 326 M 88 340 L 98 332"
                  fill="none"
                  stroke="#111114"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Tiny grip knot around the pinched strings */}
                <circle cx="180" cy="229" r="3.2" fill="#111114" />
              </g>
            </g>
          </svg>

          {/* Glossy Jet-Black Pill Button positioned up-right where the strings attach */}
          <div
            className="collab-button-anchor absolute top-[18%] left-[32%] z-20 sm:top-[19%] sm:left-[44%]"
            style={{ perspective: 900 }}
          >
            <motion.button
              ref={triggerBtnRef}
              type="button"
              onClick={() => setOverlayOpen(true)}
              onPointerMove={handlePillPointerMove}
              onPointerLeave={handlePillPointerLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              whileHover={{
                y: -4,
                scale: 1.02,
                boxShadow:
                  '0 30px 54px -14px rgba(0, 0, 0, 0.55), 0 12px 22px -8px rgba(0, 0, 0, 0.35)',
              }}
              whileTap={{ scale: 0.97, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-[#3A3A40] bg-[linear-gradient(180deg,#2A2A30_0%,#111114_48%,#070709_100%)] px-4 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[#EAE8E2] uppercase shadow-[0_22px_44px_-14px_rgba(0,0,0,0.48),inset_0_1px_1px_rgba(255,255,255,0.28)] sm:gap-2.5 sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.14em] md:px-10 md:py-5 md:text-base"
            >
              {/* Dynamic Glossy Specular Light Sweep on Hover */}
              <motion.span
                aria-hidden="true"
                style={{ backgroundImage: glareGradient }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              {/* Top Specular Edge Highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0.5 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />
              <span className="relative z-10 whitespace-nowrap">LET&apos;S COLLABORATE</span>
              <ArrowUpRight
                className="relative z-10 h-4 w-4 shrink-0 text-[#F4C940] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <p className="mt-3 hidden pl-2 font-mono text-[10px] tracking-[0.16em] text-[#4D4B45] uppercase sm:block sm:text-[11px]">
              Click or tap to open direct contact card
            </p>
          </div>
        </div>

        <p className="mt-2 text-center font-mono text-[10px] tracking-[0.16em] text-[#4D4B45] uppercase sm:hidden">
          Click or tap to open direct contact card
        </p>

        {/* Quiet Verified Contact Strip below the Artwork */}
        <div className="mt-10 grid gap-4 border-t border-[#111114]/16 pt-7 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={PERSONAL_INFO.emailHref}
            className="group flex items-center gap-2.5 font-mono text-[#111114] transition-opacity hover:opacity-75"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate underline decoration-[#111114]/30 underline-offset-4">
              {PERSONAL_INFO.email}
            </span>
          </a>

          <a
            href={PERSONAL_INFO.phoneHref}
            className="flex items-center gap-2.5 font-mono text-[#111114] transition-opacity hover:opacity-75"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{PERSONAL_INFO.phone}</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 font-mono text-[#111114] transition-opacity hover:opacity-75"
          >
            <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="underline decoration-[#111114]/30 underline-offset-4">
              LinkedIn Profile
            </span>
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 font-mono text-[#111114] transition-opacity hover:opacity-75"
          >
            <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="underline decoration-[#111114]/30 underline-offset-4">
              github.com/vamshikarnekota007
            </span>
          </a>
        </div>
      </div>

      {/* Accessible Contact & Start-a-Project Overlay (Framer Motion AnimatePresence) */}
      <AnimatePresence>
        {overlayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeOverlay();
            }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B0B0D]/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="collab-dialog-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#EAE8E2]/20 bg-[#0B0B0D] p-6 text-[#EAE8E2] shadow-2xl sm:p-8"
            >
              {/* Dialog Top Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#EAE8E2]/14 pb-5">
                <div>
                  <span className="inline-block bg-[#F4C940] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.18em] text-[#0B0B0D] uppercase">
                    DIRECT CONTACT DOSSIER
                  </span>
                  <h3
                    id="collab-dialog-title"
                    className="mt-3 font-display text-2xl font-bold text-[#F6F4EE] sm:text-3xl"
                  >
                    Let&apos;s work together, {PERSONAL_INFO.displayName.split(' ')[0]}.
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#9E9B93]">
                    {PERSONAL_INFO.location} · Verified channels from resume
                  </p>
                </div>

                <button
                  ref={closeOverlayBtnRef}
                  type="button"
                  onClick={closeOverlay}
                  aria-label="Close contact overlay"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#EAE8E2]/20 bg-[#121216] text-[#EAE8E2] transition-colors hover:border-[#F4C940] hover:text-[#F4C940]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Verified Channels Grid */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="border border-[#EAE8E2]/16 bg-[#121216] p-4 sm:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-widest text-[#9E9B93] uppercase">
                        Primary Email
                      </span>
                      <a
                        href={PERSONAL_INFO.emailHref}
                        className="mt-1 block break-all font-mono text-sm font-semibold text-[#F4C940] hover:underline"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 border border-[#EAE8E2]/20 bg-[#0B0B0D] px-3 py-1.5 font-mono text-[11px] text-[#EAE8E2] transition-colors hover:border-[#F4C940]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#F4C940]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#F4C940]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#EAE8E2]/16 bg-[#121216] p-4 transition-colors hover:border-[#4C8BF5]"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold text-[#EAE8E2]">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9E9B93]" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#EAE8E2]/16 bg-[#121216] p-4 transition-colors hover:border-[#F4C940]"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-[#F4C940]" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold text-[#EAE8E2]">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9E9B93]" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="flex items-center gap-3 border border-[#EAE8E2]/16 bg-[#121216] p-4 transition-colors hover:border-[#EAE8E2]/45"
                >
                  <Phone className="h-4 w-4 text-[#E04F3E]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#EAE8E2]">{PERSONAL_INFO.phone}</span>
                </a>

                <div className="flex items-center gap-3 border border-[#EAE8E2]/16 bg-[#121216] p-4">
                  <MapPin className="h-4 w-4 text-[#F4C940]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#EAE8E2]">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              {/* Start a Project Toggle / Form */}
              <div className="mt-6 border-t border-[#EAE8E2]/14 pt-6">
                {!showProjectComposer ? (
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[#9E9B93]">
                      Want to send a structured brief directly?
                    </p>
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setShowProjectComposer(true)}
                      className="inline-flex items-center gap-2 bg-[#F4C940] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#0B0B0D] uppercase transition-colors hover:bg-[#EAE8E2]"
                    >
                      <span>Start a Project</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.button>
                  </div>
                ) : (
                  <form onSubmit={handleProjectSubmit} noValidate className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-mono text-xs font-bold tracking-wider text-[#F4C940] uppercase">
                        Start a Project (Mailto Draft)
                      </h4>
                      <button
                        type="button"
                        onClick={() => setShowProjectComposer(false)}
                        className="font-mono text-[11px] text-[#9E9B93] hover:text-[#EAE8E2]"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="collab-name" className="mb-1.5 block font-mono text-[11px] text-[#EAE8E2]">
                          Your Name *
                        </label>
                        <input
                          id="collab-name"
                          type="text"
                          value={formValues.name}
                          onChange={(e) => {
                            setFormValues((p) => ({ ...p, name: e.target.value }));
                            setFormErrors((p) => ({ ...p, name: undefined }));
                          }}
                          placeholder="Name"
                          className="w-full border border-[#EAE8E2]/20 bg-[#121216] px-3 py-2.5 text-sm text-[#EAE8E2] placeholder:text-[#9E9B93]/60 focus:border-[#F4C940] focus:outline-none"
                        />
                        {formErrors.name && (
                          <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-[#E04F3E]">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" />
                            <span>{formErrors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="collab-email" className="mb-1.5 block font-mono text-[11px] text-[#EAE8E2]">
                          Your Email *
                        </label>
                        <input
                          id="collab-email"
                          type="email"
                          value={formValues.email}
                          onChange={(e) => {
                            setFormValues((p) => ({ ...p, email: e.target.value }));
                            setFormErrors((p) => ({ ...p, email: undefined }));
                          }}
                          placeholder="you@company.com"
                          className="w-full border border-[#EAE8E2]/20 bg-[#121216] px-3 py-2.5 text-sm text-[#EAE8E2] placeholder:text-[#9E9B93]/60 focus:border-[#F4C940] focus:outline-none"
                        />
                        {formErrors.email && (
                          <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-[#E04F3E]">
                            <AlertCircle className="h-3 w-3" aria-hidden="true" />
                            <span>{formErrors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="collab-message" className="mb-1.5 block font-mono text-[11px] text-[#EAE8E2]">
                        Project Brief / Role Details *
                      </label>
                      <textarea
                        id="collab-message"
                        rows={3}
                        value={formValues.message}
                        onChange={(e) => {
                          setFormValues((p) => ({ ...p, message: e.target.value }));
                          setFormErrors((p) => ({ ...p, message: undefined }));
                        }}
                        placeholder="Share scope, timeline, or engineering role..."
                        className="w-full resize-y border border-[#EAE8E2]/20 bg-[#121216] px-3 py-2.5 text-sm text-[#EAE8E2] placeholder:text-[#9E9B93]/60 focus:border-[#F4C940] focus:outline-none"
                      />
                      {formErrors.message && (
                        <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-[#E04F3E]">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          <span>{formErrors.message}</span>
                        </p>
                      )}
                    </div>

                    {draftNotice && (
                      <div role="status" className="border border-[#F4C940]/50 bg-[#121216] p-3 text-xs">
                        <p className="font-mono font-semibold text-[#F4C940]">
                          Opening your default email app with this brief pre-filled.
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <a
                            href={draftNotice.mailtoUrl}
                            className="bg-[#F4C940] px-3 py-1 font-mono text-[11px] font-bold text-[#0B0B0D]"
                          >
                            Launch Mailto
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="border border-[#EAE8E2]/20 px-3 py-1 font-mono text-[11px] text-[#EAE8E2]"
                          >
                            {copiedDraft ? 'Copied Brief' : 'Copy Brief'}
                          </button>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#F4C940] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#0B0B0D] uppercase transition-colors hover:bg-[#EAE8E2]"
                    >
                      <span>Compose Email Draft</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
