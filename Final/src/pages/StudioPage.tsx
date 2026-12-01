import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, PROCESS_STAGES, RoutePath, STUDIO_FAQS, STUDIO_METRICS } from '../data/studioData';
import ResilientImage from '../components/ResilientImage';
import {
  AnimatedMetricValue,
  EASE_ARCHITECTURAL,
  HighlightSweep,
  MagneticWrap,
  MaskLineReveal,
  ScrollReveal,
  ScrollScaleStage,
  SpotlightSurface,
  StaggerGroup,
  StaggerItem,
} from '../components/ScrollPrimitives';

interface StudioPageProps {
  onNavigate: (route: RoutePath) => void;
}

const ENGAGEMENT_MODELS = [
  {
    index: '01.',
    title: 'Quick Website & Design Sprint',
    idealFor: 'New product launches & company websites',
    duration: '3–5 Weeks',
    description:
      'A focused plan covering clean page design, fast website build, and clear weekly progress updates until launch.',
  },
  {
    index: '02.',
    title: 'Full Website or App Build',
    idealFor: 'Complete business sites, customer portals & mobile apps',
    duration: '6–12 Weeks',
    description:
      'End-to-end work from early sketches and clickable screen previews to a fully tested website or mobile app ready for customers.',
  },
  {
    index: '03.',
    title: 'Monthly Design & Dev Support',
    idealFor: 'Growing companies launching regular updates',
    duration: 'Monthly Plan',
    description:
      'Ongoing senior design and development help to keep your website, app, and customer experience fresh and converting.',
  },
];

export default function StudioPage({ onNavigate }: StudioPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="bg-sky-atmosphere">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-14 sm:space-y-16">
        {/* Studio Hero with Masked Headline & Scale Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 sm:pb-12 border-b border-[#D4E5FA]">
          <StaggerGroup
            mountImmediately
            staggerDelay={0.08}
            className="lg:col-span-6 space-y-5"
          >
            <StaggerItem yOffset={16}>
              <p className="text-xs font-bold text-[#1D4ED8]">About URBAN DESIGNERS</p>
            </StaggerItem>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#0F1F45] [text-wrap:balance]">
              <MaskLineReveal delay={0.05}>Simple, clear design backed by</MaskLineReveal>
              <MaskLineReveal delay={0.14} className="mt-1">
                <HighlightSweep delay={0.24}>reliable development.</HighlightSweep>
              </MaskLineReveal>
            </h1>
            <StaggerItem yOffset={20}>
              <p className="text-sm sm:text-base text-[#4A6085] leading-relaxed">
                Built around <strong className="text-[#0F1F45]">Design. Define. Deliver.</strong>,
                URBAN DESIGNERS creates websites and mobile apps that look professional, load fast,
                and make it easy for customers to trust and buy from you.
              </p>
            </StaggerItem>
            <StaggerItem yOffset={20}>
              <div className="pt-2">
                <MagneticWrap className="w-full sm:w-auto">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.16, ease: EASE_ARCHITECTURAL }}
                    onClick={() => onNavigate('/contact')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm shadow-sm shadow-[#1D4ED8]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer group"
                  >
                    Work With Our Team
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.button>
                </MagneticWrap>
              </div>
            </StaggerItem>
          </StaggerGroup>

          <ScrollScaleStage className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_ARCHITECTURAL }}
              className="aspect-[16/10] rounded-3xl overflow-hidden border border-[#CBE0FA] bg-[#EFF6FF] shadow-lg shadow-[#1D4ED8]/10 group"
            >
              <ResilientImage
                src={BRAND.heroImage}
                alt="URBAN DESIGNERS minimalist white and sky-blue workspace"
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                fallbackTitle="URBAN DESIGNERS Studio"
              />
            </motion.div>
          </ScrollScaleStage>
        </div>

        {/* Staggered Metrics Strip with Animated Counters */}
        <StaggerGroup
          staggerDelay={0.09}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          {STUDIO_METRICS.map((metric) => (
            <StaggerItem key={metric.label} yOffset={24} className="h-full">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18, ease: EASE_ARCHITECTURAL }}
                className="group h-full rounded-2xl border border-[#CBE0FA] hover:border-[#1D4ED8] bg-white transition-all duration-150 shadow-xs hover:shadow-md hover:shadow-[#1D4ED8]/10 overflow-hidden"
              >
                <SpotlightSurface className="h-full p-4 sm:p-6">
                  <div className="space-y-1.5">
                    <p className="font-display font-bold text-2xl sm:text-3xl text-[#1D4ED8] tabular-nums">
                      <AnimatedMetricValue value={metric.value} />
                    </p>
                    <p className="font-semibold text-xs sm:text-sm text-[#0F1F45]">{metric.label}</p>
                    <p className="text-[11px] sm:text-xs text-[#4A6085] leading-relaxed">{metric.context}</p>
                  </div>
                </SpotlightSurface>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Brand Ethos Showcase */}
        <ScrollReveal yOffset={28}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-[#FDE047] rounded-3xl p-6 sm:p-10 border border-[#FACC15]">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold text-[#1D4ED8]">Our Brand Ethos</p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-[#0F1F45] [text-wrap:balance]">
                Built to turn business ideas into clear, high-trust digital products.
              </h2>
              <p className="text-sm sm:text-base text-[#0F1F45]/85 leading-relaxed max-w-xl">
                Guided by <strong className="text-[#0F1F45]">Design. Define. Deliver.</strong>,
                URBAN DESIGNERS unites strategic UI/UX design with fast, reliable engineering—so
                every website and mobile app we launch earns customer trust from the very first tap.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { label: 'Clarity First', detail: 'Focused, zero-clutter customer journeys' },
                  { label: 'Sub-Second Speed', detail: 'Fast builds tuned under 0.8s load' },
                  { label: '100% Ownership', detail: 'Complete code & brand file handoff' },
                ].map((pillar) => (
                  <div
                    key={pillar.label}
                    className="rounded-xl bg-white/85 border border-[#0F1F45]/10 px-3.5 py-2.5"
                  >
                    <p className="font-display font-bold text-xs text-[#0F1F45]">{pillar.label}</p>
                    <p className="text-[11px] text-[#4A6085] leading-snug mt-0.5">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                className="w-full max-w-[300px] aspect-square rounded-3xl bg-white border border-[#0F1F45]/10 shadow-md overflow-hidden flex items-center justify-center transform-gpu"
              >
                <img
                  src={BRAND.logos.whiteBg}
                  alt="URBAN DESIGNERS brand monogram"
                  className="w-full h-full object-contain scale-[1.7]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </ScrollReveal>

        {/* Staggered 3-Stage Process */}
        <div className="space-y-6">
          <ScrollReveal>
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1D4ED8]">How We Work</p>
              <h2 className="font-display font-bold text-3xl tracking-tight text-[#0F1F45]">
                Three clear steps. No surprises.
              </h2>
            </div>
          </ScrollReveal>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STAGES.map((stage) => (
              <StaggerItem key={stage.index} yOffset={28} className="h-full">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  className="group h-full rounded-3xl border border-[#CBE0FA] hover:border-[#1D4ED8] bg-white transition-all duration-150 shadow-xs hover:shadow-lg hover:shadow-[#1D4ED8]/10 overflow-hidden"
                >
                  <SpotlightSurface className="h-full p-7">
                    <div className="space-y-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
                          {stage.index}
                        </span>
                        <h3 className="font-display font-bold text-2xl text-[#0F1F45]">{stage.word}</h3>
                      </div>
                      <p className="font-semibold text-sm text-[#0F1F45]">{stage.title}</p>
                      <p className="text-sm text-[#4A6085] leading-relaxed">{stage.description}</p>
                    </div>
                  </SpotlightSurface>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Staggered Engagement Models */}
        <div className="space-y-6">
          <ScrollReveal>
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#1D4ED8]">Ways to Work Together</p>
              <h2 className="font-display font-bold text-3xl tracking-tight text-[#0F1F45]">
                Flexible plans to fit your business stage.
              </h2>
            </div>
          </ScrollReveal>

          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGAGEMENT_MODELS.map((model) => (
              <StaggerItem key={model.index} yOffset={28} className="h-full">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  className="group h-full rounded-3xl border border-[#CBE0FA] hover:border-[#1D4ED8] bg-[#F4F9FF] transition-all duration-150 hover:shadow-lg hover:shadow-[#1D4ED8]/10 overflow-hidden"
                >
                  <SpotlightSurface className="h-full p-7">
                    <div className="h-full flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                            {model.index}
                          </span>
                          <span className="font-semibold text-[#4A6085]">{model.duration}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-[#0F1F45]">{model.title}</h3>
                        <p className="text-xs font-bold text-[#1D4ED8]">{model.idealFor}</p>
                        <p className="text-sm text-[#4A6085] leading-relaxed">{model.description}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate('/contact')}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F1F45] group-hover:text-[#1D4ED8] transition-colors cursor-pointer"
                      >
                        Ask About This Plan
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </SpotlightSurface>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Company & Brand FAQs */}
        <section className="space-y-6 pt-6 border-t border-[#D4E5FA]" aria-label="Brand and Company FAQs">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-bold text-[#1D4ED8]">Company &amp; Brand FAQs</p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#0F1F45]">
                  Common questions about URBAN DESIGNERS.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                Ask a Direct Question
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>

          <StaggerGroup staggerDelay={0.07} className="space-y-3">
            {STUDIO_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <StaggerItem key={faq.question} yOffset={16}>
                  <div
                    className={`rounded-2xl border transition-colors duration-150 overflow-hidden ${
                      isOpen
                        ? 'bg-white border-[#1D4ED8]/50 shadow-sm shadow-[#1D4ED8]/8'
                        : 'bg-white/90 border-[#CBE0FA] hover:border-[#1D4ED8]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md tabular-nums shrink-0 ${
                            isOpen
                              ? 'bg-[#FDE047] text-[#0F1F45]'
                              : 'bg-[#EFF6FF] text-[#1D4ED8]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display font-bold text-sm sm:text-lg text-[#0F1F45] leading-snug">
                          {faq.question}
                        </span>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1D4ED8]' : 'text-[#4A6085]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="faq-body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-3.5 sm:pl-[4.25rem] text-xs sm:text-sm text-[#4A6085] leading-relaxed border-t border-[#E4F1FF]/80">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </section>
      </div>
    </div>
  );
}
