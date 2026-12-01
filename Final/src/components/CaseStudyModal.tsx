import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CaseStudy, ServiceCategory } from '../data/studioData';
import ResilientImage from './ResilientImage';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onCommission: (service: ServiceCategory) => void;
}

export default function CaseStudyModal({
  project,
  onClose,
  onCommission,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0F1F45]/45 sm:backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl border border-[#CBE0FA] shadow-2xl shadow-[#1D4ED8]/10 overflow-hidden max-h-[92dvh] flex flex-col"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#D4E5FA] bg-[#F4F9FF] shrink-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#4A6085] min-w-0">
                <span className="font-bold text-[#1D4ED8]">{project.client}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.disciplines.join(' / ')}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.06, rotate: 90 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.18 }}
                onClick={onClose}
                className="w-10 h-10 rounded-xl border border-[#CBE0FA] bg-white flex items-center justify-center text-[#0F1F45] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors shrink-0 cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-8 space-y-7 sm:space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.06 }}
              >
                <h2
                  id="case-study-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#0F1F45]"
                >
                  {project.title}
                </h2>
                <p className="mt-2.5 text-base text-[#4A6085] leading-relaxed max-w-2xl">
                  {project.summary}
                </p>
              </motion.div>

              {/* High-Resolution Project Showcase Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#D4E5FA] bg-[#F2F8FF]"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackTitle={project.title}
                />
              </motion.div>

              {/* Quantified Outcome Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-[#CBE0FA] rounded-2xl p-5 bg-[#F2F8FF]">
                {project.results.map((result, idx) => (
                  <motion.div
                    key={result.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.14 + idx * 0.06 }}
                    className="space-y-1"
                  >
                    <p className="font-display font-bold text-2xl text-[#1D4ED8] tabular-nums">
                      {result.value}
                    </p>
                    <p className="text-xs font-medium text-[#4A6085]">{result.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base text-[#0F1F45]">
                    01. The Problem
                  </h3>
                  <p className="text-sm text-[#4A6085] leading-relaxed">{project.challenge}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base text-[#0F1F45]">
                    02. How We Solved It
                  </h3>
                  <p className="text-sm text-[#4A6085] leading-relaxed">{project.solution}</p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="pt-4 border-t border-[#D4E5FA]">
                <h3 className="font-display font-bold text-sm text-[#0F1F45] mb-3">
                  What We Delivered
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#0F1F45]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTA Bar */}
            <div className="px-6 py-4 border-t border-[#D4E5FA] bg-[#F4F9FF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0">
              <p className="text-sm text-[#4A6085]">
                Want similar results for your business?
              </p>
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  const targetService = project.category;
                  onClose();
                  onCommission(targetService);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] text-white hover:bg-[#1E40AF] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                Discuss a Similar Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
