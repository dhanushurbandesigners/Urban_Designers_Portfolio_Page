import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, ServiceCategory } from '../data/studioData';

const QUICK_TOPICS: ServiceCategory[] = [
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Interface Design',
];

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<ServiceCategory>('Web Development');
  const [selectedLine, setSelectedLine] = useState(0);
  const [customNote, setCustomNote] = useState('');

  const phone = BRAND.phones[selectedLine];
  const composedMessage = customNote.trim()
    ? `Hello URBAN DESIGNERS, I need help with ${selectedTopic}: ${customNote.trim()}`
    : `Hello URBAN DESIGNERS, I would like to discuss a ${selectedTopic} project.`;
  const whatsappUrl = `https://wa.me/${phone.wa}?text=${encodeURIComponent(composedMessage)}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[min(calc(100vw-2rem),352px)] max-h-[calc(100dvh-6rem)] overflow-y-auto bg-white sm:bg-white/95 sm:backdrop-blur-md rounded-2xl border border-[#CBE0FA] shadow-2xl shadow-[#1D4ED8]/15"
            role="dialog"
            aria-label="WhatsApp Customer Support"
          >
            {/* Header */}
            <div className="bg-[#1D4ED8] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="font-display font-bold text-base">WhatsApp Studio Support</p>
                <p className="text-xs text-white/85">Quick reply from our team</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close WhatsApp support drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Topic Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#0F1F45]">
                  Service Needed
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <motion.button
                        key={topic}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelectedTopic(topic)}
                        className={`relative px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'text-[#0F1F45]'
                            : 'bg-[#F2F8FF] text-[#4A6085] border border-[#D4E5FA] hover:text-[#0F1F45]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="wa-topic-active"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-[#FDE047]"
                          />
                        )}
                        <span className="relative z-10">{topic}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Support Line */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#0F1F45]">
                  Choose Phone Number
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BRAND.phones.map((item, idx) => (
                    <motion.button
                      key={item.raw}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedLine(idx)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        selectedLine === idx
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'border-[#D4E5FA] bg-white text-[#4A6085] hover:border-[#1D4ED8]/40'
                      }`}
                    >
                      {item.raw}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Optional Quick Note */}
              <div className="space-y-1.5">
                <label htmlFor="wa-quick-note" className="block text-xs font-semibold text-[#0F1F45]">
                  Quick Message
                </label>
                <textarea
                  id="wa-quick-note"
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Tell us what you are building..."
                  className="w-full rounded-lg border border-[#D4E5FA] bg-[#F8FBFF] px-3 py-2 text-sm text-[#0F1F45] placeholder:text-[#7E92B2] focus:border-[#1D4ED8] focus:outline-none resize-none"
                />
              </div>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Trigger (Respects <15% mobile sticky cap) */}
      <motion.button
        type="button"
        whileHover={{ y: -3, scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-12 px-4 rounded-xl bg-[#FDE047] hover:bg-[#FACC15] text-[#0F1F45] border border-[#FACC15] shadow-lg shadow-[#1D4ED8]/10 flex items-center gap-2 font-display font-bold text-sm cursor-pointer"
        aria-label="Open WhatsApp Customer Support"
        aria-expanded={isOpen}
      >
        <MessageCircle className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
        <span className="whitespace-nowrap">WhatsApp</span>
      </motion.button>
    </div>
  );
}
