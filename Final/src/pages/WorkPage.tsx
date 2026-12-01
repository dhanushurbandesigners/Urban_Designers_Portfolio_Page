import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CASE_STUDIES, CaseStudy, RoutePath, ServiceCategory } from '../data/studioData';
import ResilientImage from '../components/ResilientImage';
import {
  EASE_ARCHITECTURAL,
  HighlightSweep,
  MagneticWrap,
  MaskLineReveal,
  ScrollReveal,
  SpotlightSurface,
  StaggerGroup,
  StaggerItem,
} from '../components/ScrollPrimitives';

interface WorkPageProps {
  onSelectProject: (project: CaseStudy) => void;
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
}

const CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Interface Design',
];

export default function WorkPage({ onSelectProject, onNavigate }: WorkPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');

  const projects =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter(
          (project) =>
            project.category === selectedCategory ||
            project.disciplines.includes(selectedCategory)
        );

  return (
    <div className="bg-sky-atmosphere">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-10 sm:space-y-12">
        {/* Page Header with Staggered Mask Reveal */}
        <StaggerGroup
          mountImmediately
          staggerDelay={0.08}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D4E5FA]"
        >
          <StaggerItem yOffset={20} className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold text-[#1D4ED8]">Our Work</p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#0F1F45] [text-wrap:balance]">
              <MaskLineReveal delay={0.05}>
                Real{' '}
                <HighlightSweep delay={0.22}>websites, apps</HighlightSweep>
              </MaskLineReveal>
              <MaskLineReveal delay={0.14}>&amp; brand designs we built.</MaskLineReveal>
            </h1>
            <p className="text-sm sm:text-base text-[#4A6085] leading-relaxed">
              See how we help businesses launch faster websites, simple mobile apps, and clear
              designs that win more customers.
            </p>
          </StaggerItem>

          <StaggerItem yOffset={20} className="w-full sm:w-auto">
            <MagneticWrap className="w-full sm:w-auto">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: EASE_ARCHITECTURAL }}
                onClick={() => onNavigate('/contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm shadow-sm shadow-[#1D4ED8]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Discuss Your Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </MagneticWrap>
          </StaggerItem>
        </StaggerGroup>

        {/* Interactive Category Filter */}
        <ScrollReveal yOffset={16}>
          <div
            className="w-full sm:w-auto inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#F2F8FF] border border-[#CBE0FA]"
            role="tablist"
            aria-label="Filter portfolio archive"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#4A6085] hover:text-[#0F1F45]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#1D4ED8] shadow-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {category === 'All' ? `All Work (${CASE_STUDIES.length})` : category}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Staggered Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.05, 0.15), ease: EASE_ARCHITECTURAL }}
                whileHover={{ y: -6 }}
                onClick={() => onSelectProject(project)}
                className="group bg-white rounded-3xl border border-[#CBE0FA] hover:border-[#1D4ED8] hover:shadow-xl hover:shadow-[#1D4ED8]/10 overflow-hidden cursor-pointer transition-all duration-200 transform-gpu"
              >
                <SpotlightSurface className="h-full">
                  <div className="h-full flex flex-col">
                    <div className="w-full aspect-[4/3] overflow-hidden bg-[#EFF6FF] border-b border-[#D4E5FA]">
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        fallbackTitle={project.title}
                      />
                    </div>

                    <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A6085]">
                          <span className="font-bold text-[#1D4ED8]">{project.client}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.disciplines.join(' / ')}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#0F1F45] group-hover:text-[#1D4ED8] transition-colors">
                          {project.title}
                        </h2>

                        <p className="text-sm text-[#4A6085] leading-relaxed">{project.summary}</p>
                      </div>

                      <div className="pt-4 border-t border-[#E4F1FF] flex flex-wrap items-center justify-between gap-2.5">
                        <span className="font-display font-bold text-base text-[#0F1F45] tabular-nums">
                          <span className="underline decoration-[#FACC15] decoration-[3px] underline-offset-4">
                            {project.metric}
                          </span>
                          <span className="ml-2 font-sans font-normal text-xs text-[#4A6085]">
                            {project.metricLabel}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] whitespace-nowrap shrink-0">
                          Open
                          <ArrowUpRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightSurface>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
