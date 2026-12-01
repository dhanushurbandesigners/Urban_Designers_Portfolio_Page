import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { RoutePath, SERVICES, ServiceCategory } from '../data/studioData';
import {
  CycleProgressBar,
  EASE_ARCHITECTURAL,
  HighlightSweep,
  MagneticWrap,
  MaskLineReveal,
  ScrollReveal,
  SpotlightSurface,
  StaggerGroup,
  StaggerItem,
  useLastScrollTimestampRef,
} from '../components/ScrollPrimitives';

interface ServicesPageProps {
  initialService?: ServiceCategory;
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
}

const SERVICE_SLIDE_MS = 3000;

function ServiceVisualStage({ serviceId }: { serviceId: string }) {
  if (serviceId === 'web-development') {
    return (
      <motion.div
        key="visual-web"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="rounded-2xl bg-white border border-[#CBE0FA] p-4 sm:p-5 space-y-4 shadow-xs transform-gpu"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#1D4ED8]">
          <span>Enterprise Web Architecture</span>
          <span className="tabular-nums">99 / 100 Speed · &lt; 0.8s Load</span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 min-h-[7.5rem]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.34, ease: EASE_ARCHITECTURAL }}
            className="col-span-7 origin-left rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] border border-[#CBE0FA] p-3 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#1D4ED8]">Custom React &amp; API Core</span>
              <span className="font-mono text-[10px] font-semibold text-[#0F1F45]/70">SSR + Edge</span>
            </div>
            <div className="space-y-1.5">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.36, delay: 0.08, ease: EASE_ARCHITECTURAL }}
                className="h-2 w-5/6 origin-left rounded-full bg-[#1D4ED8]/30"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.36, delay: 0.14, ease: EASE_ARCHITECTURAL }}
                className="h-2 w-3/5 origin-left rounded-full bg-[#0EA5E9]/45"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06, ease: EASE_ARCHITECTURAL }}
            className="col-span-5 rounded-xl bg-[#FDE047] border border-[#FACC15] p-3 flex flex-col justify-between"
          >
            <span className="text-[11px] font-bold text-[#0F1F45]">Conversion Lift</span>
            <div className="flex items-baseline justify-between gap-1">
              <span className="font-display font-bold text-2xl text-[#0F1F45] tabular-nums">3.4x</span>
              <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">0.6s FCP</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (serviceId === 'mobile-apps') {
    return (
      <motion.div
        key="visual-mobile"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="rounded-2xl bg-white border border-[#CBE0FA] p-4 sm:p-5 space-y-4 shadow-xs transform-gpu"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#1D4ED8]">
          <span>iOS &amp; Android Front UI &amp; Motion</span>
          <span className="tabular-nums">60fps Gesture Engine</span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 min-h-[7.5rem]">
          {/* Animated Phone Front-UI Preview */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
            className="w-full sm:w-32 h-32 rounded-2xl border-2 border-[#1D4ED8] bg-[#F2F8FF] p-2.5 flex flex-col justify-between shrink-0"
          >
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-8 rounded-full bg-[#1D4ED8]/30" />
              <div className="h-1.5 w-4 rounded-full bg-[#0EA5E9]/45" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.08, ease: EASE_ARCHITECTURAL }}
              className="rounded-lg bg-[#1D4ED8] text-white p-2 text-[10px] font-bold flex items-center justify-between"
            >
              <span>Front UI</span>
              <span className="text-[#FDE047]">60fps</span>
            </motion.div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.34, delay: 0.12, ease: EASE_ARCHITECTURAL }}
              className="h-3 rounded-md bg-[#FDE047] origin-left"
            />
          </motion.div>

          <div className="flex-1 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F1F45]">
              <span>Thumb-Zone UI &amp; Gesture Fluidity</span>
              <span className="font-mono text-[#1D4ED8] tabular-nums">4.9 ★</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#EFF6FF] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 0.96 }}
                transition={{ duration: 0.42, ease: EASE_ARCHITECTURAL }}
                className="h-full origin-left bg-gradient-to-r from-[#1D4ED8] to-[#0EA5E9]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-lg bg-[#F4F9FF] border border-[#CBE0FA] px-2.5 py-1.5">
                <p className="text-[10px] font-bold text-[#0F1F45]">Front-End Screens</p>
                <p className="text-[10px] text-[#4A6085]">Ergonomic card sheets</p>
              </div>
              <div className="rounded-lg bg-[#F4F9FF] border border-[#CBE0FA] px-2.5 py-1.5">
                <p className="text-[10px] font-bold text-[#0F1F45]">Micro-Motion</p>
                <p className="text-[10px] text-[#4A6085]">Spring tap feedback</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (serviceId === 'ui-ux-design') {
    return (
      <motion.div
        key="visual-uiux"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
        className="rounded-2xl bg-white border border-[#CBE0FA] p-4 sm:p-5 space-y-4 shadow-xs transform-gpu"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#1D4ED8]">
          <span>End-to-End Product Design Craft</span>
          <span className="tabular-nums">+140% Usability Lift</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            {
              step: '01. Research',
              title: 'User Psychology',
              detail: 'Journey maps & friction audits',
              highlight: false,
            },
            {
              step: '02. Wireframe',
              title: 'Screen Hierarchy',
              detail: 'Structured flows & layouts',
              highlight: false,
            },
            {
              step: '03. Prototype',
              title: 'Interactive UI',
              detail: 'Clickable Figma validation',
              highlight: true,
            },
          ].map((node, i) => (
            <motion.div
              key={node.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: i * 0.06, ease: EASE_ARCHITECTURAL }}
              className={`rounded-xl border p-3 flex flex-col justify-between gap-2 ${
                node.highlight
                  ? 'bg-[#FDE047] border-[#FACC15] text-[#0F1F45]'
                  : 'bg-[#F4F9FF] border-[#CBE0FA] text-[#0F1F45]'
              }`}
            >
              <span className="font-mono text-[10px] font-bold text-[#1D4ED8]">{node.step}</span>
              <div>
                <p className="font-display font-bold text-xs">{node.title}</p>
                <p className="text-[11px] text-[#4A6085] leading-snug">{node.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key="visual-interface"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
      className="rounded-2xl bg-white border border-[#CBE0FA] p-4 sm:p-5 space-y-4 shadow-xs transform-gpu"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#1D4ED8]">
        <span>Enterprise Brand &amp; Interface Architecture</span>
        <span className="tabular-nums">Multi-Surface Scale</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 min-h-[7.5rem]">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
          className="sm:col-span-7 rounded-xl bg-gradient-to-br from-[#F4F9FF] to-[#E6F1FF] border border-[#CBE0FA] p-3 flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-xs text-[#0F1F45]">
              Unified Digital Brand Identity
            </span>
            <span className="font-mono text-[10px] font-bold text-[#1D4ED8]">Cross-Product</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {['Web Flagship', 'Client Portal', 'Mobile Suite'].map((surface, idx) => (
              <motion.div
                key={surface}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: 0.05 + idx * 0.04 }}
                className="rounded-lg bg-white border border-[#CBE0FA] p-2 text-center"
              >
                <p className="text-[10px] font-bold text-[#0F1F45] leading-tight">{surface}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.08, ease: EASE_ARCHITECTURAL }}
          className="sm:col-span-5 rounded-xl bg-[#1D4ED8] text-white p-3 flex flex-col justify-between"
        >
          <span className="font-mono text-[10px] text-[#FDE047] font-semibold">Brand Governance</span>
          <div>
            <p className="font-display font-bold text-sm leading-snug">Zero Visual Drift</p>
            <p className="text-[11px] text-white/80 leading-snug mt-0.5">
              Cohesive layouts &amp; editorial hierarchy across every team.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ServicesPage({ initialService, onNavigate }: ServicesPageProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoveringDossier, setIsHoveringDossier] = useState(false);

  const selectorRef = useRef<HTMLDivElement>(null);
  const isSelectorInView = useInView(selectorRef, { amount: 0.25 });
  const lastScrollAtRef = useLastScrollTimestampRef();
  const isServiceTourActive =
    autoPlay && isSelectorInView && !isHoveringDossier;

  useEffect(() => {
    if (initialService) {
      const match = SERVICES.find((s) => s.title === initialService);
      if (match) setActiveId(match.id);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isServiceTourActive) return;
    let timerId: number;

    const scheduleNext = (delayMs: number) => {
      timerId = window.setTimeout(() => {
        const sinceScroll = performance.now() - lastScrollAtRef.current;
        if (sinceScroll < 380) {
          scheduleNext(380 - sinceScroll);
          return;
        }
        setActiveId((prevId) => {
          const currentIdx = SERVICES.findIndex((s) => s.id === prevId);
          const nextIdx = (currentIdx + 1) % SERVICES.length;
          return SERVICES[nextIdx].id;
        });
      }, delayMs);
    };

    scheduleNext(SERVICE_SLIDE_MS);
    return () => window.clearTimeout(timerId);
  }, [isServiceTourActive, activeId, lastScrollAtRef]);

  const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  const handleSelectService = (id: string) => {
    setActiveId(id);
  };

  return (
    <div className="bg-sky-atmosphere">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-14 sm:space-y-16">
        {/* Header with Masked Display Reveal */}
        <StaggerGroup
          mountImmediately
          staggerDelay={0.08}
          className="max-w-3xl space-y-3 pb-7 sm:pb-8 border-b border-[#D4E5FA]"
        >
          <StaggerItem yOffset={16}>
            <p className="text-xs font-bold text-[#1D4ED8]">Capabilities &amp; Approach</p>
          </StaggerItem>
          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#0F1F45] [text-wrap:balance]">
            <MaskLineReveal delay={0.05}>Design &amp; engineering built for</MaskLineReveal>
            <MaskLineReveal delay={0.14} className="mt-1">
              <HighlightSweep delay={0.24}>enterprise-grade scale.</HighlightSweep>
            </MaskLineReveal>
          </h1>
          <StaggerItem yOffset={20}>
            <p className="text-sm sm:text-base text-[#4A6085] leading-relaxed">
              Explore what we build, how our team executes, and what makes URBAN DESIGNERS
              distinct across all four disciplines—cycling automatically or selectable on tap.
            </p>
          </StaggerItem>
        </StaggerGroup>

        {/* Interactive Auto-Cycling Split Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Service Buttons: Compact 2x2 Grid on Mobile, Full Stacked Selector on Desktop */}
          <div ref={selectorRef} className="lg:col-span-5">
            <StaggerGroup
              staggerDelay={0.08}
              className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3"
            >
              {SERVICES.map((service) => {
                const isSelected = service.id === activeService.id;
                return (
                  <StaggerItem key={service.id} yOffset={22}>
                    <motion.button
                      type="button"
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.16, ease: EASE_ARCHITECTURAL }}
                      onClick={() => handleSelectService(service.id)}
                      className={`relative w-full h-full text-left p-3.5 sm:p-5 rounded-2xl border transition-colors duration-150 cursor-pointer overflow-hidden ${
                        isSelected
                          ? 'text-white border-[#1E40AF] shadow-lg shadow-[#1D4ED8]/20'
                          : 'bg-white text-[#0F1F45] border-[#CBE0FA] hover:border-[#1D4ED8]'
                      }`}
                    >
                      {isSelected && (
                        <>
                          <motion.div
                            layoutId="services-active-panel"
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#1D4ED8] z-0"
                          />
                          <CycleProgressBar
                            active={isServiceTourActive}
                            durationMs={SERVICE_SLIDE_MS}
                            resetKey={service.id}
                            className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-[#FDE047] z-10 will-change-transform"
                          />
                        </>
                      )}
                      <div className="relative z-10 space-y-1 sm:space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[11px] sm:text-xs font-semibold tabular-nums ${
                              isSelected ? 'text-[#FDE047]' : 'text-[#1D4ED8]'
                            }`}
                          >
                            {service.index}
                          </span>
                          <span
                            className={`hidden sm:inline text-[11px] font-medium tabular-nums ${
                              isSelected ? 'text-white/80' : 'text-[#4A6085]'
                            }`}
                          >
                            {service.timeline}
                          </span>
                        </div>
                        <h2 className="font-display font-bold text-sm sm:text-xl tracking-tight leading-snug">
                          {service.title}
                        </h2>
                        <p
                          className={`hidden sm:block text-sm leading-relaxed ${
                            isSelected ? 'text-white/85' : 'text-[#4A6085]'
                          }`}
                        >
                          {service.shortDesc}
                        </p>
                      </div>
                    </motion.button>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>

          {/* Right Detailed Animated Dossier */}
          <div
            onMouseEnter={() => setIsHoveringDossier(true)}
            onMouseLeave={() => setIsHoveringDossier(false)}
            className="lg:col-span-7 bg-[#F4F9FF] rounded-3xl border border-[#CBE0FA] p-5 sm:p-9 shadow-sm relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: EASE_ARCHITECTURAL }}
                className="space-y-6 sm:space-y-7 transform-gpu"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#D4E5FA]">
                  <div className="space-y-1">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#1D4ED8] tabular-nums">
                      {activeService.index}
                    </span>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F1F45] tracking-tight">
                      {activeService.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FDE047] text-[#0F1F45] text-xs font-bold whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                      {activeService.timeline}
                    </div>

                    <button
                      type="button"
                      onClick={() => setAutoPlay((prev) => !prev)}
                      aria-label={autoPlay ? 'Pause service slide tour' : 'Play service slide tour'}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#CBE0FA] hover:border-[#1D4ED8] text-[#0F1F45] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {autoPlay ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                          <span className="hidden sm:inline">Pause Tour</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                          <span className="hidden sm:inline">Auto-Play</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Live Animated Visual Explanation Canvas */}
                <ServiceVisualStage serviceId={activeService.id} />

                {/* Structured 3-Pillar Breakdown: What We Do, How We Do It, Our Uniqueness */}
                <div className="grid grid-cols-1 gap-3.5">
                  <div className="rounded-2xl bg-white border border-[#CBE0FA] p-4 sm:p-5 space-y-1.5">
                    <p className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                      01. What We Are Going To Do
                    </p>
                    <p className="text-sm text-[#0F1F45] leading-relaxed">{activeService.whatWeDo}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl bg-white border border-[#CBE0FA] p-4 sm:p-5 space-y-1.5">
                      <p className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                        02. How We Do It
                      </p>
                      <p className="text-xs sm:text-sm text-[#4A6085] leading-relaxed">
                        {activeService.howWeDoIt}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#EFF6FF] border border-[#BAE0FF] p-4 sm:p-5 space-y-1.5">
                      <p className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                        03. What Makes Us Unique
                      </p>
                      <p className="text-xs sm:text-sm text-[#0F1F45] leading-relaxed">
                        {activeService.uniqueness}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-2">
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-sm text-[#0F1F45]">
                      Key Deliverables
                    </h3>
                    <ul className="space-y-2.5">
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A6085]">
                          <CheckCircle2
                            className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-sm text-[#0F1F45]">
                      Measurable Impact
                    </h3>
                    <ul className="space-y-2.5">
                      {activeService.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#4A6085]">
                          <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-0.5 shrink-0">
                            —
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#D4E5FA] space-y-3">
                  <h3 className="font-display font-bold text-sm text-[#0F1F45]">
                    Architecture &amp; Standards
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A6085]">
                    {activeService.stack.map((tool, index) => (
                      <span key={tool} className="inline-flex items-center gap-2">
                        <span className="font-semibold text-[#0F1F45]">{tool}</span>
                        {index < activeService.stack.length - 1 && (
                          <span className="text-[#1D4ED8]" aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4">
                  <MagneticWrap className="w-full sm:w-auto">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate('/contact', activeService.title)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm shadow-sm shadow-[#1D4ED8]/20 transition-colors sm:whitespace-nowrap text-center shrink-0 cursor-pointer group"
                    >
                      <span>Request Proposal for {activeService.title}</span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </MagneticWrap>

                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className="text-sm font-bold text-[#1D4ED8] hover:underline transition-colors cursor-pointer text-center sm:text-left"
                  >
                    See Example Projects →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Side-by-Side Service Comparison */}
        <div className="space-y-6 pt-4">
          <ScrollReveal>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#1D4ED8]">Quick Comparison</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#0F1F45]">
                Compare our services &amp; timelines.
              </h2>
            </div>
          </ScrollReveal>

          <StaggerGroup
            staggerDelay={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {SERVICES.map((service) => (
              <StaggerItem key={service.id} yOffset={28} className="h-full">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  className="group h-full bg-white rounded-3xl border border-[#CBE0FA] hover:border-[#1D4ED8] hover:shadow-lg hover:shadow-[#1D4ED8]/10 transition-all duration-200 overflow-hidden"
                >
                  <SpotlightSurface className="h-full p-6">
                    <div className="h-full flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                          {service.index}
                        </span>
                        <h3 className="font-display font-bold text-xl text-[#0F1F45]">
                          {service.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#4A6085] tabular-nums">
                          Timeline: {service.timeline}
                        </p>
                        <ul className="pt-3 border-t border-[#E4F1FF] space-y-2 text-xs text-[#4A6085]">
                          {service.deliverables.slice(0, 3).map((d) => (
                            <li key={d} className="flex items-start gap-2">
                              <span className="text-[#1D4ED8] font-bold">·</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate('/contact', service.title)}
                        className="w-full py-3 sm:py-2.5 px-4 rounded-xl bg-[#F2F8FF] hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white font-semibold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Ask About {service.title}
                      </button>
                    </div>
                  </SpotlightSurface>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </div>
  );
}
