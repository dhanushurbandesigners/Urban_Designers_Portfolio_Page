import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Mail, MessageCircle, Pause, Phone, Play } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  BRAND,
  CASE_STUDIES,
  CaseStudy,
  PROCESS_STAGES,
  RoutePath,
  SERVICES,
  ServiceCategory,
  STUDIO_METRICS,
  TESTIMONIALS,
} from '../data/studioData';
import ResilientImage from '../components/ResilientImage';
import {
  AnimatedMetricValue,
  CycleProgressBar,
  EASE_ARCHITECTURAL,
  HighlightSweep,
  MagneticWrap,
  MaskLineReveal,
  ScrollReveal,
  ScrollScaleStage,
  ScrollVelocityMarquee,
  SpotlightSurface,
  StaggerGroup,
  StaggerItem,
  TiltStage3D,
  useLastScrollTimestampRef,
} from '../components/ScrollPrimitives';

interface HomePageProps {
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
  onSelectProject: (project: CaseStudy) => void;
}

type HeroPreviewKey = 'web' | 'mobile' | 'system';

const HERO_PREVIEW_TABS: {
  key: HeroPreviewKey;
  label: string;
  headline: string;
  subline: string;
  metric: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  projectIndex: number;
}[] = [
  {
    key: 'web',
    label: 'Websites',
    headline: 'Fast, modern websites built to grow sales',
    subline: 'Opens cleanly under 1 second, works on every phone and computer, and makes it easy for clients to reach you.',
    metric: '0.6s',
    metricLabel: 'Page Load Time',
    image: BRAND.heroImage,
    imageAlt: 'URBAN DESIGNERS white and sky-blue design workspace',
    projectIndex: 0,
  },
  {
    key: 'mobile',
    label: 'Mobile Apps',
    headline: 'Smooth iPhone & Android apps for daily use',
    subline: 'Clear buttons, comfortable one-hand navigation, and fast screens your customers enjoy using.',
    metric: '4.9 ★',
    metricLabel: 'User Store Rating',
    image: CASE_STUDIES[1].image,
    imageAlt: CASE_STUDIES[1].imageAlt,
    projectIndex: 1,
  },
  {
    key: 'system',
    label: 'Interface Design',
    headline: 'Unified digital brand systems built for scale',
    subline: 'Cohesive product architecture uniting corporate web portals, executive dashboards, and mobile experiences under one authoritative identity.',
    metric: '3.2x',
    metricLabel: 'Faster Product Rollout',
    image: CASE_STUDIES[3].image,
    imageAlt: CASE_STUDIES[3].imageAlt,
    projectIndex: 3,
  },
];

const STAGE_SLIDE_MS = 3000;

function InteractiveStageCanvas({ stageIndex }: { stageIndex: number }) {
  if (stageIndex === 0) {
    return (
      <motion.div
        key="stage-design"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="space-y-4 transform-gpu"
      >
        <div className="flex items-center justify-between text-xs font-mono text-[#1D4ED8]">
          <span>01. Plan &amp; Wireframe</span>
          <span>Clear Page Flow</span>
        </div>
        <div className="relative h-40 rounded-2xl border border-[#CBE0FA] bg-white p-4 overflow-hidden">
          <svg viewBox="0 0 320 120" className="w-full h-full" aria-hidden="true">
            <motion.rect
              x="8"
              y="10"
              width="304"
              height="24"
              rx="6"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.36, ease: EASE_ARCHITECTURAL }}
            />
            <motion.rect
              x="8"
              y="46"
              width="180"
              height="64"
              rx="8"
              fill="#F2F8FF"
              stroke="#0EA5E9"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.42, delay: 0.06, ease: EASE_ARCHITECTURAL }}
            />
            <motion.rect
              x="200"
              y="46"
              width="112"
              height="64"
              rx="8"
              fill="#FEF9C3"
              stroke="#FACC15"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.42, delay: 0.1, ease: EASE_ARCHITECTURAL }}
            />
            <motion.path
              d="M24 22 H120 M24 68 H160 M24 84 H136 M216 74 H292"
              stroke="#1D4ED8"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.44, delay: 0.12, ease: EASE_ARCHITECTURAL }}
            />
          </svg>
        </div>
      </motion.div>
    );
  }

  if (stageIndex === 1) {
    return (
      <motion.div
        key="stage-define"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="space-y-4 transform-gpu"
      >
        <div className="flex items-center justify-between text-xs font-mono text-[#1D4ED8]">
          <span>02. Brand Colors &amp; Type</span>
          <span>Style &amp; Readability</span>
        </div>
        <div className="min-h-[10rem] sm:h-40 rounded-2xl border border-[#CBE0FA] bg-white p-3.5 sm:p-4 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
            {[
              { hex: 'Royal Blue', bg: 'bg-[#1D4ED8]', text: 'text-white' },
              { hex: 'Sky Blue', bg: 'bg-[#0EA5E9]', text: 'text-white' },
              { hex: 'Sun Yellow', bg: 'bg-[#FDE047]', text: 'text-[#0F1F45]' },
              { hex: 'Soft Tint', bg: 'bg-[#EFF6FF]', text: 'text-[#0F1F45]' },
            ].map((swatch, idx) => (
              <motion.div
                key={swatch.hex}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22, delay: idx * 0.04, ease: EASE_ARCHITECTURAL }}
                className={`${swatch.bg} ${swatch.text} rounded-xl p-2 sm:p-2.5 border border-[#CBE0FA]/60 flex flex-col justify-end h-14 sm:h-20`}
              >
                <span className="font-mono text-[10px] font-bold">{swatch.hex}</span>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#4A6085] pt-2 border-t border-[#E4F1FF]">
            <span>Clean Brand Fonts</span>
            <span className="font-mono text-[#1D4ED8] font-semibold">Balanced Layout Rules</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key="stage-deliver"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
      className="space-y-4 transform-gpu"
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#1D4ED8]">
        <span>03. Build &amp; Launch</span>
        <span>Ready for Customers</span>
      </div>
      <div className="h-40 rounded-2xl border border-[#CBE0FA] bg-gradient-to-br from-[#F4F9FF] to-[#E8F3FF] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="font-display font-bold text-base text-[#0F1F45]">Fast Website &amp; App Launch</p>
            <p className="text-xs text-[#4A6085]">Tested on Phones, Tablets &amp; Desktops</p>
          </div>
          <span className="font-mono text-lg font-bold text-[#1D4ED8] bg-[#FDE047] px-2.5 py-1 rounded-lg tabular-nums">
            0.6s
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#0F1F45]">
            <span>Mobile &amp; Desktop Speed</span>
            <span className="font-mono text-[#1D4ED8] tabular-nums">100%</span>
          </div>
          <div className="h-2.5 rounded-full bg-white border border-[#CBE0FA] overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
              className="h-full origin-left bg-gradient-to-r from-[#1D4ED8] via-[#0EA5E9] to-[#FACC15]"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [stageAutoPlay, setStageAutoPlay] = useState(true);
  const [isHoveringMethodology, setIsHoveringMethodology] = useState(false);
  const [heroTab, setHeroTab] = useState<HeroPreviewKey>('web');

  const methodologyRef = useRef<HTMLElement>(null);
  const isMethodologyInView = useInView(methodologyRef, { amount: 0.4 });
  const lastScrollAtRef = useLastScrollTimestampRef();
  const isMethodologyActive =
    stageAutoPlay && isMethodologyInView && !isHoveringMethodology;

  useEffect(() => {
    if (!isMethodologyActive) return;
    let timerId: number;

    const scheduleNext = (delayMs: number) => {
      timerId = window.setTimeout(() => {
        const sinceScroll = performance.now() - lastScrollAtRef.current;
        if (sinceScroll < 380) {
          scheduleNext(380 - sinceScroll);
          return;
        }
        setActiveStageIdx((prev) => (prev + 1) % PROCESS_STAGES.length);
      }, delayMs);
    };

    scheduleNext(STAGE_SLIDE_MS);
    return () => window.clearTimeout(timerId);
  }, [isMethodologyActive, activeStageIdx, lastScrollAtRef]);

  const activeHeroTab =
    HERO_PREVIEW_TABS.find((t) => t.key === heroTab) || HERO_PREVIEW_TABS[0];

  return (
    <div>
      {/* Top Announcement & Sprint Promotion Strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
        className="bg-[#EFF6FF] border-b border-[#D4E5FA] px-5 py-2.5 text-center"
      >
        <p className="text-xs sm:text-sm text-[#0F1F45] font-medium">
          <span>Now booking website &amp; app projects starting at ₹35,000.</span>{' '}
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-1 font-bold text-[#1D4ED8] hover:underline ml-1 cursor-pointer"
          >
            Get a free quote
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </p>
      </motion.div>

      {/* 1. Monumental Sky-Atmosphere Hero with Interactive 3D Showcase Stage */}
      <section className="relative bg-sky-atmosphere border-b border-[#D4E5FA] overflow-x-clip">
        {/* Lightweight Radial Ambient Glows (zero blur-filter cost for smooth 60fps mobile scroll) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[6%] w-[460px] h-[460px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(147, 197, 253, 0.45) 0%, transparent 68%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 left-[4%] w-[360px] h-[360px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(253, 224, 71, 0.32) 0%, transparent 68%)',
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
          <StaggerGroup
            mountImmediately
            staggerDelay={0.09}
            delayChildren={0.04}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <StaggerItem yOffset={16}>
              <p className="text-xs sm:text-sm font-bold text-[#1D4ED8] tracking-wide">
                {BRAND.tagline}
              </p>
            </StaggerItem>

            <h1 className="font-display font-bold text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.04] tracking-tight text-[#0F1F45] [text-wrap:balance]">
              <MaskLineReveal delay={0.06}>Modern websites &amp; apps for</MaskLineReveal>
              <MaskLineReveal delay={0.16} className="mt-1">
                <HighlightSweep delay={0.32} className="shadow-xs">
                  growing brands.
                </HighlightSweep>
              </MaskLineReveal>
            </h1>

            <StaggerItem yOffset={20}>
              <p className="text-base sm:text-xl text-[#4A6085] leading-relaxed max-w-2xl mx-auto">
                URBAN DESIGNERS designs and builds fast websites, easy-to-use mobile apps,
                and clear customer journeys that turn visitors into loyal clients.
              </p>
            </StaggerItem>

            <StaggerItem yOffset={20}>
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <MagneticWrap className="w-full sm:w-auto">
                  <motion.button
                    type="button"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE_ARCHITECTURAL }}
                    onClick={() => onNavigate('/contact')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#1D4ED8]/25 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer group"
                  >
                    Start a Project
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.button>
                </MagneticWrap>

                <MagneticWrap strength={0.16} className="w-full sm:w-auto">
                  <motion.button
                    type="button"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE_ARCHITECTURAL }}
                    onClick={() => onNavigate('/work')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[#CBE0FA] bg-white hover:border-[#1D4ED8] text-[#0F1F45] hover:text-[#1D4ED8] font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer group"
                  >
                    See Our Work
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.button>
                </MagneticWrap>
              </div>
            </StaggerItem>

            <StaggerItem yOffset={14}>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#4A6085]">
                <span>Web Development</span>
                <span className="text-[#0EA5E9]" aria-hidden="true">·</span>
                <span>Mobile Apps</span>
                <span className="text-[#0EA5E9]" aria-hidden="true">·</span>
                <span>UI/UX Design</span>
                <span className="text-[#0EA5E9]" aria-hidden="true">·</span>
                <span>Interface Design</span>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* Interactive 3D Perspective Studio Showcase Stage */}
          <ScrollScaleStage className="mt-10 sm:mt-14">
            <TiltStage3D maxTilt={3}>
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE_ARCHITECTURAL }}
                className="relative w-full rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border border-[#CBE0FA] bg-[#EFF6FF] shadow-2xl shadow-[#1D4ED8]/14 group"
              >
                {/* Mobile Top Tab Strip (Docked cleanly above media on <640px so all 3 buttons fit without clipping) */}
                <div className="relative z-30 sm:absolute sm:top-6 sm:left-6 sm:right-6 bg-white/95 sm:bg-transparent border-b sm:border-b-0 border-[#D4E5FA] p-2.5 sm:p-0 flex flex-wrap items-center justify-between gap-2 sm:gap-3 pointer-events-auto">
                  <div
                    role="tablist"
                    aria-label="Interactive discipline preview"
                    className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-[#F2F8FF] sm:bg-white/95 sm:backdrop-blur-xl border border-[#CBE0FA] sm:shadow-md sm:shadow-[#1D4ED8]/12"
                  >
                    {HERO_PREVIEW_TABS.map((tab) => {
                      const active = heroTab === tab.key;
                      return (
                        <motion.button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ duration: 0.14 }}
                          onClick={() => setHeroTab(tab.key)}
                          className={`relative z-10 px-1.5 sm:px-4 py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer select-none text-center ${
                            active ? 'text-white' : 'text-[#4A6085] hover:text-[#0F1F45]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-stage-tab"
                              transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-lg sm:rounded-xl bg-[#1D4ED8] shadow-xs"
                            />
                          )}
                          <span className="relative z-10 pointer-events-none truncate block">{tab.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <span className="hidden md:inline-block px-3.5 py-2 rounded-xl bg-[#FDE047] text-[#0F1F45] font-display font-bold text-xs shadow-sm whitespace-nowrap shrink-0">
                    Design. Define. Deliver.
                  </span>
                </div>

                <div className="relative aspect-[16/10] sm:aspect-[16/9] max-h-[580px] w-full overflow-hidden">
                  {/* Interactive Tabbed Visual Crossfade */}
                  <div className="absolute inset-0 z-0 pointer-events-none">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeHeroTab.key}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.38, ease: EASE_ARCHITECTURAL }}
                        className="w-full h-full"
                      >
                        <ResilientImage
                          src={activeHeroTab.image}
                          alt={activeHeroTab.imageAlt}
                          loading="eager"
                          fetchPriority="high"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                          fallbackTitle={activeHeroTab.label}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Interactive Animated Spec Card (Docked below on mobile, floating glass on sm+) */}
                <div className="relative z-20 sm:absolute sm:inset-x-6 sm:bottom-6 sm:rounded-2xl bg-white/95 sm:bg-white/92 sm:backdrop-blur-md border-t sm:border border-[#D4E5FA] p-4 sm:p-5 sm:shadow-lg sm:shadow-[#1D4ED8]/12">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHeroTab.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-0.5 max-w-xl">
                        <p className="font-display font-bold text-sm sm:text-lg text-[#0F1F45]">
                          {activeHeroTab.headline}
                        </p>
                        <p className="text-xs sm:text-sm text-[#4A6085]">
                          {activeHeroTab.subline}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <div className="text-left sm:text-right">
                          <p className="font-display font-bold text-lg sm:text-2xl text-[#1D4ED8] tabular-nums">
                            {activeHeroTab.metric}
                          </p>
                          <p className="text-[11px] font-medium text-[#4A6085]">
                            {activeHeroTab.metricLabel}
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          whileHover={{ y: -2, scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ duration: 0.14 }}
                          onClick={() => onSelectProject(CASE_STUDIES[activeHeroTab.projectIndex])}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FDE047] hover:bg-[#FACC15] text-[#0F1F45] text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                        >
                          View Project
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </motion.button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </TiltStage3D>
          </ScrollScaleStage>

          {/* Staggered 4-Column Proof Strip with Clean Hairline Dividers */}
          <StaggerGroup
            staggerDelay={0.08}
            className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#D4E5FA] rounded-2xl border border-[#CBE0FA] shadow-sm overflow-hidden"
          >
            {STUDIO_METRICS.map((metric) => (
              <StaggerItem
                key={metric.label}
                yOffset={22}
                className="bg-white/95 py-4 px-4 sm:py-5 sm:px-6 space-y-1 transition-colors duration-200 hover:bg-[#F4F9FF]"
              >
                <p className="font-display font-bold text-2xl sm:text-3xl text-[#1D4ED8] tabular-nums">
                  <AnimatedMetricValue value={metric.value} />
                </p>
                <p className="font-semibold text-xs sm:text-sm text-[#0F1F45]">{metric.label}</p>
                <p className="text-[11px] sm:text-xs text-[#4A6085] leading-snug">{metric.context}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 2. Scroll-Velocity Reactive Discipline Marquee Strip */}
      <ScrollVelocityMarquee
        baseSpeed={3.4}
        className="bg-[#EFF6FF] border-b border-[#D4E5FA] py-3.5"
      >
        {[0, 1, 2, 3].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-8 px-4 font-display font-bold text-sm sm:text-base text-[#1D4ED8] tracking-tight"
            aria-hidden={dup > 0}
          >
            <span>Web Development</span>
            <span className="text-[#0EA5E9]">·</span>
            <span>Mobile Apps</span>
            <span className="text-[#0EA5E9]">·</span>
            <span>UI/UX Design</span>
            <span className="text-[#0EA5E9]">·</span>
            <span>Interface Design</span>
            <span className="text-[#0EA5E9]">·</span>
            <span className="bg-[#FDE047] text-[#0F1F45] px-2.5 py-0.5 rounded-lg">
              Design. Define. Deliver.
            </span>
            <span className="text-[#0EA5E9]">·</span>
          </div>
        ))}
      </ScrollVelocityMarquee>

      {/* 3. Compact Core Capabilities Strip (2x2 hairline grid on mobile matching 48+ strip, 4-col cards on desktop) */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 sm:py-16">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#1D4ED8] tracking-wide">
                Our Services
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-[#0F1F45] [text-wrap:balance]">
                Websites, apps &amp; clear user design.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer group self-start sm:self-auto"
            >
              See All Services
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </ScrollReveal>

        <StaggerGroup
          staggerDelay={0.09}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px sm:gap-4 bg-[#D4E5FA] sm:bg-transparent rounded-2xl sm:rounded-none border border-[#CBE0FA] sm:border-0 shadow-sm sm:shadow-none overflow-hidden sm:overflow-visible"
        >
          {SERVICES.map((service, idx) => {
            const surfaceClass =
              service.accentVariant === 'cobalt'
                ? 'bg-[#1D4ED8] text-white sm:border-[#1E40AF] sm:shadow-lg sm:shadow-[#1D4ED8]/15'
                : service.accentVariant === 'yellow'
                ? 'bg-[#FDE047] text-[#0F1F45] sm:border-[#FACC15]'
                : idx === 3
                ? 'bg-[#EFF6FF] text-[#0F1F45] sm:border-[#BAE0FF] sm:hover:border-[#1D4ED8]'
                : 'bg-white text-[#0F1F45] sm:border-[#CBE0FA] sm:hover:border-[#1D4ED8]';

            const glowColor =
              service.accentVariant === 'cobalt'
                ? 'rgba(253, 224, 71, 0.24)'
                : service.accentVariant === 'yellow'
                ? 'rgba(255, 255, 255, 0.55)'
                : 'rgba(29, 78, 216, 0.24)';

            const mutedTextClass =
              service.accentVariant === 'cobalt'
                ? 'text-white/85'
                : service.accentVariant === 'yellow'
                ? 'text-[#0F1F45]/80'
                : 'text-[#4A6085]';

            const indexColorClass =
              service.accentVariant === 'cobalt'
                ? 'text-[#FDE047]'
                : 'text-[#1D4ED8]';

            const actionColorClass =
              service.accentVariant === 'cobalt'
                ? 'text-[#FDE047]'
                : service.accentVariant === 'yellow'
                ? 'text-[#0F1F45]'
                : 'text-[#1D4ED8]';

            return (
              <StaggerItem key={service.id} yOffset={28} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  onClick={() => onNavigate('/services', service.title)}
                  className={`${surfaceClass} group h-full rounded-none sm:rounded-2xl border-0 sm:border transition-shadow duration-200 hover:shadow-xl hover:shadow-[#1D4ED8]/12 cursor-pointer overflow-hidden`}
                >
                  <SpotlightSurface glowColor={glowColor} className="h-full p-3.5 sm:p-5">
                    <div className="h-full flex flex-col justify-between gap-3 sm:gap-4">
                      <div className="space-y-1.5 sm:space-y-2">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className={`font-mono text-[11px] sm:text-xs font-bold tabular-nums ${indexColorClass}`}>
                            {service.index}
                          </span>
                          <span className={`text-[10px] sm:text-[11px] font-medium whitespace-nowrap ${mutedTextClass}`}>
                            {service.timeline}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-sm sm:text-lg tracking-tight leading-snug">
                          {service.title}
                        </h3>

                        <p className={`text-[11px] sm:text-sm leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none ${mutedTextClass}`}>
                          {service.shortDesc}
                        </p>
                      </div>

                      <div className="pt-2.5 sm:pt-3 border-t border-current/15 flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold ${actionColorClass}`}
                        >
                          View Details
                          <ArrowUpRight
                            className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </SpotlightSurface>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* 5. Brand Identity & Interactive Auto-Cycling Scrollytelling Methodology */}
      <section ref={methodologyRef} className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Yellow Brand Emblem + Live Animated Architecture Stage */}
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
              className="rounded-[2rem] border border-[#FACC15] bg-[#FDE047] p-6 sm:p-7 shadow-xl shadow-[#1D4ED8]/10 space-y-5 transform-gpu"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={BRAND.logos.yellowBg}
                    alt="URBAN DESIGNERS sun-yellow and blue brand mark"
                    className="w-16 h-16 object-cover rounded-2xl border border-[#0F1F45]/10 bg-white shadow-sm"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-display font-bold text-lg text-[#0F1F45]">{BRAND.name}</p>
                    <p className="text-xs font-semibold text-[#1D4ED8]">{BRAND.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs font-bold text-[#0F1F45] bg-white/75 px-2.5 py-1 rounded-lg tabular-nums">
                    {PROCESS_STAGES[activeStageIdx].index} {PROCESS_STAGES[activeStageIdx].word}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStageAutoPlay((prev) => !prev)}
                    aria-label={stageAutoPlay ? 'Pause slide animation' : 'Play slide animation'}
                    className="w-8 h-8 rounded-lg bg-white/80 hover:bg-white text-[#0F1F45] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {stageAutoPlay ? (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Live Animated Stage Canvas Synchronized with Stage Rows */}
              <div className="rounded-2xl bg-[#F4F9FF] border border-[#CBE0FA] p-4 shadow-inner">
                <AnimatePresence mode="wait">
                  <InteractiveStageCanvas stageIndex={activeStageIdx} />
                </AnimatePresence>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Right Column: Interactive Staggered 3-Step Ethos with Live Auto-Play Progress */}
          <div
            className="lg:col-span-7 space-y-8"
            onMouseEnter={() => setIsHoveringMethodology(true)}
            onMouseLeave={() => setIsHoveringMethodology(false)}
          >
            <ScrollReveal>
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#1D4ED8]">How We Work</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#0F1F45] [text-wrap:balance]">
                  Design. Define.{' '}
                  <span className="bg-[#FDE047] text-[#0F1F45] px-2.5 rounded-xl inline-block">
                    Deliver.
                  </span>
                </h2>
                <p className="text-base text-[#4A6085] leading-relaxed max-w-2xl">
                  We follow three practical steps—from planning simple layouts to launching a fast,
                  dependable product your customers love using.
                </p>
              </div>
            </ScrollReveal>

            <StaggerGroup staggerDelay={0.08} className="space-y-2.5">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = activeStageIdx === idx;
                return (
                  <StaggerItem key={stage.index} yOffset={16}>
                    <motion.div
                      onMouseEnter={() => setActiveStageIdx(idx)}
                      onClick={() => setActiveStageIdx(idx)}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.14, ease: EASE_ARCHITECTURAL }}
                      className={`relative p-5 rounded-2xl border grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors duration-150 cursor-pointer overflow-hidden ${
                        isActive
                          ? 'border-[#1D4ED8]/45 shadow-sm'
                          : 'bg-white border-[#D4E5FA] hover:bg-[#F8FBFF]'
                      }`}
                    >
                      {isActive && (
                        <>
                          <motion.div
                            layoutId="home-methodology-highlight"
                            transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#EFF6FF] z-0"
                          />
                          <CycleProgressBar
                            active={isMethodologyActive}
                            durationMs={STAGE_SLIDE_MS}
                            resetKey={idx}
                            className="absolute bottom-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-[#1D4ED8] to-[#0EA5E9] z-10 will-change-transform"
                          />
                        </>
                      )}
                      <div className="relative z-10 sm:col-span-4 flex items-baseline gap-3">
                        <span className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
                          {stage.index}
                        </span>
                        <span className="font-display font-bold text-xl text-[#0F1F45]">
                          {stage.word}
                        </span>
                      </div>
                      <div className="relative z-10 sm:col-span-8 space-y-1">
                        <p className="font-semibold text-sm text-[#0F1F45]">{stage.title}</p>
                        <p className="text-sm text-[#4A6085] leading-relaxed">{stage.description}</p>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 6. Client Stories (Stacked One-by-One with Structured Sequential Details) */}
      <section className="bg-[#EFF6FF] border-t border-[#D4E5FA] py-14 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <ScrollReveal>
            <div className="mb-8 sm:mb-10 space-y-2">
              <p className="text-xs font-bold text-[#1D4ED8]">Client Stories</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#0F1F45]">
                Trusted by business owners and product teams.
              </h2>
            </div>
          </ScrollReveal>

          <StaggerGroup staggerDelay={0.12} className="space-y-5">
            {TESTIMONIALS.map((item, idx) => (
              <StaggerItem key={item.author} yOffset={28}>
                <motion.blockquote
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  className="group bg-white rounded-2xl sm:rounded-3xl border border-[#CBE0FA] hover:border-[#1D4ED8] overflow-hidden transition-all duration-150 shadow-xs hover:shadow-lg hover:shadow-[#1D4ED8]/10"
                >
                  <SpotlightSurface className="p-5 sm:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
                      <div className="lg:col-span-7 space-y-3">
                        <span className="inline-block font-mono text-xs font-bold text-[#1D4ED8] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <p className="text-sm sm:text-lg text-[#0F1F45] leading-relaxed">
                          “{item.quote}”
                        </p>
                      </div>

                      <footer className="lg:col-span-5 rounded-2xl bg-[#F4F9FF] border border-[#D4E5FA] divide-y divide-[#D4E5FA] overflow-hidden">
                        <div className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
                          <span className="font-medium text-[#4A6085] shrink-0">Client</span>
                          <span className="font-display font-bold text-[#0F1F45] text-right">
                            {item.author}
                          </span>
                        </div>
                        <div className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
                          <span className="font-medium text-[#4A6085] shrink-0">Role</span>
                          <span className="font-semibold text-[#0F1F45] text-right">
                            {item.role}
                          </span>
                        </div>
                        <div className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
                          <span className="font-medium text-[#4A6085] shrink-0">Company</span>
                          <span className="font-semibold text-[#1D4ED8] text-right">
                            {item.company}
                          </span>
                        </div>
                        <div className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm bg-white/70">
                          <span className="font-medium text-[#4A6085] shrink-0">Result</span>
                          <span className="font-bold text-[#0F1F45] bg-[#FDE047] px-2.5 py-0.5 rounded-lg tabular-nums text-right">
                            {item.outcome}
                          </span>
                        </div>
                      </footer>
                    </div>
                  </SpotlightSurface>
                </motion.blockquote>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. Conversion Callout Banner */}
      <section className="bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9] text-white py-16 sm:py-20">
        <StaggerGroup
          staggerDelay={0.1}
          className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <StaggerItem yOffset={26} className="lg:col-span-7 space-y-4">
            <p className="text-sm font-bold text-[#FDE047]">Ready to get started?</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight [text-wrap:balance]">
              Turn your business idea into a{' '}
              <span className="text-[#FDE047]">website or app clients trust.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
              Send us a short project note or chat on WhatsApp for a clear 24-hour plan and quote,
              with packages starting at ₹35,000.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/90 pt-1">
              <span>24-Hour Reply</span>
              <span className="text-[#FDE047]" aria-hidden="true">·</span>
              <span>Weekly Progress Previews</span>
              <span className="text-[#FDE047]" aria-hidden="true">·</span>
              <span>Full Code &amp; Design Ownership</span>
            </div>
          </StaggerItem>

          <StaggerItem
            yOffset={26}
            className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-end justify-end gap-3"
          >
            <MagneticWrap className="w-full sm:w-auto">
              <motion.button
                type="button"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.15 }}
                onClick={() => onNavigate('/contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FDE047] hover:bg-[#FACC15] text-[#0F1F45] font-bold text-sm shadow-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Free Consultation
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </MagneticWrap>

            <MagneticWrap strength={0.16} className="w-full sm:w-auto">
              <motion.a
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.15 }}
                href={`https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
                  'Hello URBAN DESIGNERS, I would like to discuss a new project.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-white font-semibold text-sm backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#FDE047]" aria-hidden="true" />
                Chat on WhatsApp
              </motion.a>
            </MagneticWrap>
          </StaggerItem>
        </StaggerGroup>

        {/* Direct Contact Ribbon */}
        <ScrollReveal
          yOffset={18}
          delay={0.12}
          className="max-w-[1360px] mx-auto px-5 sm:px-8 mt-10 pt-8 border-t border-white/20 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/95"
        >
          <span className="inline-flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#FDE047]" aria-hidden="true" />
            {BRAND.email}
          </span>
          {BRAND.phones.map((phone) => (
            <a
              key={phone.raw}
              href={`tel:+91${phone.raw}`}
              className="inline-flex items-center gap-2 hover:text-[#FDE047] tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4 text-[#FDE047]" aria-hidden="true" />
              {phone.display}
            </a>
          ))}
          <a
            href={BRAND.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#FDE047] transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#FDE047]" aria-hidden="true" />
            {BRAND.instagram.handle}
          </a>
        </ScrollReveal>
      </section>
    </div>
  );
}
