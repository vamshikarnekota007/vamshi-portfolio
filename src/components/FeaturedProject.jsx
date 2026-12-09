import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Database, Github, Layers, Terminal } from 'lucide-react';
import { FEATURED_PROJECT, PERSONAL_INFO } from '../data/portfolioData';
import FlashlightReveal from './FlashlightReveal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ACCENT_STYLES = {
  yellow: {
    border: 'border-[#F4C940]',
    badge: 'bg-[#F4C940] text-[#0B0B0D]',
    text: 'text-[#F4C940]',
  },
  blue: {
    border: 'border-[#4C8BF5]',
    badge: 'bg-[#4C8BF5] text-[#0B0B0D]',
    text: 'text-[#4C8BF5]',
  },
  red: {
    border: 'border-[#E04F3E]',
    badge: 'bg-[#E04F3E] text-[#F6F4EE]',
    text: 'text-[#E04F3E]',
  },
};

const COLLECTIONS = [
  {
    name: 'commodities',
    purpose: 'Core commodity catalog (rice, dal, wheat), unit classifications, and current availability flags.',
    fields: ['_id', 'name', 'category', 'unit', 'stockStatus'],
  },
  {
    name: 'inventory_transactions',
    purpose: 'Multi-batch inventory inflows, quantity adjustments, and batch-level cost calculation records.',
    fields: ['_id', 'commodityId', 'quantityChange', 'recordedAt'],
  },
  {
    name: 'pricing_history',
    purpose: 'Historical commodity rates powering Weighted Average Costing (WAC) and 6% price increase alerts.',
    fields: ['_id', 'commodityId', 'pricePerUnit', 'observedDate'],
  },
];

export default function FeaturedProject() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('blueprint');
  const [selectedNodeId, setSelectedNodeId] = useState(FEATURED_PROJECT.diagramNodes[0].id);

  const activeNode =
    FEATURED_PROJECT.diagramNodes.find((n) => n.id === selectedNodeId) ??
    FEATURED_PROJECT.diagramNodes[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.case-rule',
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.case-stagger',
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.case-contributions-grid',
              start: 'top 82%',
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const renderDiagram = (isRevealedLayer) => (
    <div
      className={`border p-5 sm:p-8 ${
        isRevealedLayer
          ? 'border-[#F4C940]/60 bg-[#14141A]'
          : 'border-[#EAE8E2]/16 bg-[#121216]'
      }`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE8E2]/12 pb-4 font-mono text-[11px] uppercase">
        <span className={isRevealedLayer ? 'text-[#F4C940]' : 'text-[#9E9B93]'}>
          FIG. 01 — END-TO-END SYSTEM TOPOLOGY
        </span>
        <span className={isRevealedLayer ? 'text-[#E04F3E]' : 'text-[#9E9B93]'}>
          {isRevealedLayer ? '[X-RAY ANNOTATIONS ACTIVE]' : 'JAVA · SPRING BOOT · REACT · MONGODB'}
        </span>
      </div>

      {/* 4-Node Interactive Flow */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {FEATURED_PROJECT.diagramNodes.map((node) => {
          const accent = ACCENT_STYLES[node.accent] ?? ACCENT_STYLES.yellow;
          const isSelected = node.id === activeNode.id;

          return (
            <div
              key={node.id}
              className={`relative flex flex-col justify-between border p-4 transition-colors ${
                isRevealedLayer
                  ? `${accent.border} bg-[#0B0B0D]`
                  : isSelected
                    ? 'border-[#EAE8E2]/45 bg-[#17171C]'
                    : 'border-[#EAE8E2]/12 bg-[#0B0B0D]/80'
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isRevealedLayer ? accent.badge : 'bg-[#EAE8E2]/10 text-[#EAE8E2]'
                    }`}
                  >
                    LAYER {node.step}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 ${
                      isRevealedLayer ? accent.text : 'text-[#9E9B93]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <h4 className="font-display text-base font-bold text-[#F6F4EE]">
                  {node.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#9E9B93]">
                  {node.summary}
                </p>
              </div>

              <div
                className={`mt-4 border-t pt-3 font-mono text-[11px] leading-snug ${
                  isRevealedLayer
                    ? `border-[#EAE8E2]/20 ${accent.text}`
                    : 'border-[#EAE8E2]/10 text-[#EAE8E2]/40'
                }`}
              >
                {node.annotation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="project"
      ref={sectionRef}
      className="relative border-b border-[#EAE8E2]/14 bg-[#0B0B0D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Documentary Chapter Header */}
        <div className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs tracking-[0.2em] uppercase">
            <span className="inline-flex items-center gap-2 text-[#F4C940]">
              <span className="h-2 w-2 bg-[#E04F3E]" aria-hidden="true" />
              {FEATURED_PROJECT.index}
            </span>
            <span className="text-[#9E9B93]">AGRICULTURAL MARKET INTELLIGENCE</span>
          </div>

          <div className="case-rule mb-8 h-px w-full bg-[#EAE8E2]/18" />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-4xl font-bold tracking-[-0.035em] text-[#F6F4EE] sm:text-6xl">
                MARKETMIND{' '}
                <span className="font-serif font-normal text-[#F4C940] italic">AI</span>
              </h2>
              <p className="mt-3 font-display text-xl text-[#EAE8E2]/90 sm:text-2xl">
                {FEATURED_PROJECT.subtitle}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9E9B93] sm:text-base">
                {FEATURED_PROJECT.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
              {FEATURED_PROJECT.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#EAE8E2]/20 bg-[#121216] px-3 py-1 font-mono text-[11px] text-[#EAE8E2]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Problem / Solution Split */}
        <div className="mb-12 grid gap-8 border-y border-[#EAE8E2]/14 py-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:border-r lg:border-[#EAE8E2]/14 lg:pr-8">
            <span className="inline-block bg-[#E04F3E] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F6F4EE] uppercase">
              01 // THE PROBLEM
            </span>
            <p className="mt-4 text-base leading-relaxed text-[#EAE8E2]/90 sm:text-lg">
              {FEATURED_PROJECT.problem}
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <span className="inline-block bg-[#F4C940] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#0B0B0D] uppercase">
              02 // ENGINEERING SOLUTION &amp; ROLE
            </span>
            <p className="mt-4 text-base leading-relaxed text-[#EAE8E2]/90 sm:text-lg">
              {FEATURED_PROJECT.solution}
            </p>
            <p className="mt-4 border-l-2 border-[#4C8BF5] pl-4 font-mono text-xs leading-relaxed text-[#9E9B93]">
              {FEATURED_PROJECT.role}
            </p>
          </div>
        </div>

        {/* Core Implemented Features */}
        <div className="mb-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-[0.18em] uppercase">
            <span className="font-semibold text-[#EAE8E2]">Core Implemented Features</span>
            <span className="text-[#9E9B93]">RICE · DAL · WHEAT · WAC &amp; 6% ALERTS</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_PROJECT.keyFeatures.map((feat) => {
              const accent = ACCENT_STYLES[feat.accent] ?? ACCENT_STYLES.yellow;
              return (
                <article
                  key={feat.code}
                  className="flex flex-col justify-between border border-[#EAE8E2]/16 bg-[#121216] p-5 transition-colors hover:border-[#F4C940]/60"
                >
                  <div>
                    <span
                      className={`inline-block px-2 py-0.5 font-mono text-[10px] font-bold ${accent.badge}`}
                    >
                      {feat.code}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-[#F6F4EE]">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9E9B93]">
                      {feat.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive Diagram Explorer Tabs (Framer Motion owned) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Case study technical views"
            className="inline-flex border border-[#EAE8E2]/20 bg-[#121216] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'blueprint'}
              onClick={() => setActiveTab('blueprint')}
              className={`relative inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase transition-colors ${
                activeTab === 'blueprint' ? 'text-[#0B0B0D]' : 'text-[#EAE8E2]/80 hover:text-[#F4C940]'
              }`}
            >
              {activeTab === 'blueprint' && (
                <motion.span
                  layoutId="caseStudyTabBg"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-[#F4C940]"
                />
              )}
              <Layers className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10 font-semibold">Architecture &amp; X-Ray</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'database'}
              onClick={() => setActiveTab('database')}
              className={`relative inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase transition-colors ${
                activeTab === 'database' ? 'text-[#0B0B0D]' : 'text-[#EAE8E2]/80 hover:text-[#F4C940]'
              }`}
            >
              {activeTab === 'database' && (
                <motion.span
                  layoutId="caseStudyTabBg"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-[#F4C940]"
                />
              )}
              <Database className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10 font-semibold">MongoDB Schemas</span>
            </button>
          </div>

          {/* Layer Selector for Quick Inspection */}
          {activeTab === 'blueprint' && (
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="text-[#9E9B93]">FOCUS NODE:</span>
              {FEATURED_PROJECT.diagramNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`border px-2.5 py-1 transition-colors ${
                    selectedNodeId === node.id
                      ? 'border-[#F4C940] bg-[#F4C940]/15 text-[#F4C940]'
                      : 'border-[#EAE8E2]/15 text-[#9E9B93] hover:text-[#EAE8E2]'
                  }`}
                >
                  {node.step}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Active Interactive Schematic */}
        <AnimatePresence mode="wait">
          {activeTab === 'blueprint' ? (
            <motion.div
              key="blueprint"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <FlashlightReveal
                radius={220}
                initialX="36%"
                initialY="48%"
                label="Architecture X-Ray"
                baseLayer={renderDiagram(false)}
                revealedLayer={renderDiagram(true)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="database"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="border border-[#EAE8E2]/16 bg-[#121216] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#EAE8E2]/12 pb-4 font-mono text-[11px] uppercase">
                <span className="text-[#4C8BF5]">FIG. 02 — MONGODB DOCUMENT COLLECTIONS</span>
                <span className="text-[#9E9B93]">DATA MODELING</span>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {COLLECTIONS.map((col) => (
                  <div key={col.name} className="border border-[#EAE8E2]/14 bg-[#0B0B0D] p-5">
                    <div className="flex items-center gap-2 font-mono text-sm font-semibold text-[#F4C940]">
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                      <span>{col.name}</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#9E9B93]">
                      {col.purpose}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#EAE8E2]/10 pt-3">
                      {col.fields.map((f) => (
                        <span
                          key={f}
                          className="border border-[#EAE8E2]/15 bg-[#121216] px-2 py-0.5 font-mono text-[10px] text-[#EAE8E2]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Numbered Documentary Index of Contributions */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#EAE8E2] uppercase">
              Verified Contributions &amp; Implementation Index
            </h3>
            <span className="font-mono text-[11px] text-[#9E9B93]">01 — 06</span>
          </div>

          <div className="case-contributions-grid grid gap-x-8 gap-y-6 border-t border-[#EAE8E2]/14 pt-8 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECT.contributions.map((item) => (
              <div
                key={item.step}
                className="case-stagger border-b border-[#EAE8E2]/12 pb-6"
              >
                <span className="font-mono text-xs font-bold text-[#F4C940]">
                  {item.step} /
                </span>
                <h4 className="mt-2 font-display text-lg font-bold text-[#F6F4EE]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#9E9B93]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Final Outcome & Honest Links */}
        <div className="mt-10 flex flex-col justify-between gap-6 border border-[#EAE8E2]/16 bg-[#121216] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#F4C940] uppercase">
              Final Output
            </span>
            <p className="mt-2 text-sm leading-relaxed text-[#EAE8E2]/90 sm:text-base">
              {FEATURED_PROJECT.finalOutput}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#F4C940] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[#0B0B0D] uppercase transition-colors hover:bg-[#EAE8E2]"
            >
              <span>Discuss Architecture</span>
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#EAE8E2]/25 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#EAE8E2] uppercase transition-colors hover:border-[#F4C940] hover:text-[#F4C940]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Profile</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
