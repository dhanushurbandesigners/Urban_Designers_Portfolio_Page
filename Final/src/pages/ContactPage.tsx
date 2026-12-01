import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND, ServiceCategory } from '../data/studioData';
import {
  EASE_ARCHITECTURAL,
  HighlightSweep,
  MaskLineReveal,
  SpotlightSurface,
  StaggerGroup,
  StaggerItem,
} from '../components/ScrollPrimitives';

interface ContactPageProps {
  initialService?: ServiceCategory;
}

const SERVICE_OPTIONS: ServiceCategory[] = [
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'Interface Design',
];

const BUDGET_RANGES = [
  '₹35,000 – ₹75,000',
  '₹75,000 – ₹1,50,000',
  '₹1,50,000 – ₹3,00,000',
  '₹3,00,000+',
  'Let’s Discuss',
];

interface SubmissionReceipt {
  referenceId: string;
  deliveryMode: 'smtp' | 'relay' | 'recorded';
  name: string;
  email: string;
  service: string;
  message: string;
}

export default function ContactPage({ initialService }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState<ServiceCategory>(initialService || 'Web Development');
  const [budget, setBudget] = useState('Let’s Discuss');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are denied
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (
      !trimmedEmail ||
      trimmedEmail.length > 160 ||
      trimmedEmail.includes('..') ||
      /[<>()[\]\\,;:\s"]/.test(trimmedEmail) ||
      !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(
        trimmedEmail
      )
    ) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMsg('Please describe your project scope in at least 10 characters.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: phone.trim(),
          company: company.trim(),
          service,
          budget,
          message: trimmedMessage,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit your inquiry right now. Please try again.');
        setSubmitting(false);
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        deliveryMode: data.deliveryMode,
        name: trimmedName,
        email: trimmedEmail,
        service,
        message: trimmedMessage,
      });
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch {
      setErrorMsg('Network interruption while sending your message. You can also reach us directly via WhatsApp or Email.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFallbackUrl = receipt
    ? `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
        `Hello URBAN DESIGNERS (Ref: ${receipt.referenceId}), I am ${receipt.name} inquiring about ${receipt.service}: ${receipt.message}`
      )}`
    : `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
        'Hello URBAN DESIGNERS, I would like to discuss a new project.'
      )}`;

  return (
    <div className="bg-sky-atmosphere">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-16">
        <StaggerGroup
          mountImmediately
          staggerDelay={0.12}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
        >
          {/* Left Column: Direct Contact Details & Brand Assurance */}
          <StaggerItem yOffset={24} className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-bold text-[#1D4ED8]">Contact Us</p>
              <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#0F1F45] [text-wrap:balance]">
                <MaskLineReveal delay={0.05}>Tell us about your</MaskLineReveal>
                <MaskLineReveal delay={0.14} className="mt-1">
                  <HighlightSweep delay={0.24}>next project.</HighlightSweep>
                </MaskLineReveal>
              </h1>
              <p className="text-sm sm:text-base text-[#4A6085] leading-relaxed">
                Share what you want to build, your timeline, or any questions you have. Every
                message goes straight to{' '}
                <span className="font-semibold text-[#0F1F45]">{BRAND.email}</span> and receives
                a personal reply within 24 hours.
              </p>
            </div>

            {/* Clearly Visible Direct Contact Card */}
            <div className="group bg-[#F4F9FF] rounded-3xl border border-[#CBE0FA] shadow-xs overflow-hidden">
              <SpotlightSurface className="p-5 sm:p-7 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#4A6085]">Email Us</p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-display font-bold text-sm sm:text-lg text-[#1D4ED8] break-all">
                      <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                      {BRAND.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="px-3 py-1.5 rounded-xl border border-[#CBE0FA] bg-white text-xs font-semibold text-[#0F1F45] hover:border-[#1D4ED8] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      aria-label="Copy studio email address"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#D4E5FA] space-y-3">
                  <p className="text-xs font-semibold text-[#4A6085]">Call Us Directly</p>
                  <div className="space-y-2.5">
                    {BRAND.phones.map((item) => (
                      <a
                        key={item.raw}
                        href={`tel:+91${item.raw}`}
                        className="flex items-center gap-2.5 font-display font-bold text-base text-[#0F1F45] hover:text-[#1D4ED8] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                        <span>{item.display}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#D4E5FA] space-y-3">
                  <p className="text-xs font-semibold text-[#4A6085]">Quick WhatsApp Support</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {BRAND.phones.map((item) => (
                      <a
                        key={item.wa}
                        href={`https://wa.me/${item.wa}?text=${encodeURIComponent(
                          'Hello URBAN DESIGNERS, I would like to discuss a project.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FDE047] hover:bg-[#FACC15] text-[#0F1F45] font-bold text-xs transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                        WhatsApp {item.raw}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#D4E5FA] space-y-2">
                  <p className="text-xs font-semibold text-[#4A6085]">Social</p>
                  <a
                    href={BRAND.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-display font-bold text-sm text-[#0F1F45] hover:text-[#1D4ED8] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>Instagram · {BRAND.instagram.handle}</span>
                  </a>
                </div>
              </SpotlightSurface>
            </div>
          </StaggerItem>

          {/* Right Column: Interactive Validated Contact Form */}
          <StaggerItem
            yOffset={28}
            className="lg:col-span-7 bg-white rounded-3xl border border-[#CBE0FA] p-6 sm:p-9 shadow-lg shadow-[#1D4ED8]/5"
          >
            {receipt ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
                className="space-y-6 py-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs font-bold text-[#1D4ED8] tabular-nums">
                    Reference ID: {receipt.referenceId}
                  </p>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F1F45]">
                    Thank you, {receipt.name}. Your brief is in.
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A6085] leading-relaxed">
                    {receipt.deliveryMode === 'smtp' || receipt.deliveryMode === 'relay'
                      ? `Your ${receipt.service} inquiry has been dispatched to ${BRAND.email}. We will respond shortly.`
                      : `Your ${receipt.service} inquiry has been logged for ${BRAND.email}. For immediate live assistance, connect with our WhatsApp support line below.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappFallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FDE047] hover:bg-[#FACC15] text-[#0F1F45] font-bold text-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                    WhatsApp Support
                  </a>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-4 py-3 text-sm font-bold text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Invisible anti-bot honeypot field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-2xl text-[#0F1F45]">
                    Send Us a Project Inquiry
                  </h2>
                  <p className="text-sm text-[#4A6085]">
                    Your message goes directly to {BRAND.email}.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-red-800 text-sm font-medium"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Service Picker */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#0F1F45]">
                    What Do You Need Help With?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((option) => {
                      const active = service === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setService(option)}
                          className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'text-white border-[#1D4ED8]'
                              : 'bg-[#F2F8FF] text-[#4A6085] border-[#CBE0FA] hover:border-[#1D4ED8] hover:text-[#0F1F45]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="contact-service-active"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-xl bg-[#1D4ED8]"
                            />
                          )}
                          <span className="relative z-10">{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0F1F45]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#CBE0FA] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F1F45] placeholder:text-[#7E92B2] focus:border-[#1D4ED8] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0F1F45]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#CBE0FA] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F1F45] placeholder:text-[#7E92B2] focus:border-[#1D4ED8] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Phone & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#0F1F45]">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-[#CBE0FA] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F1F45] placeholder:text-[#7E92B2] focus:border-[#1D4ED8] focus:bg-white focus:outline-none tabular-nums transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-[#0F1F45]">
                      Business or Brand Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company name"
                      className="w-full rounded-xl border border-[#CBE0FA] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F1F45] placeholder:text-[#7E92B2] focus:border-[#1D4ED8] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Estimated Budget */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#0F1F45]">
                    Estimated Budget
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_RANGES.map((range) => {
                      const active = budget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setBudget(range)}
                          className={`relative px-3 py-1.5 rounded-xl text-xs border transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                            active
                              ? 'text-[#0F1F45] border-[#FACC15] font-bold'
                              : 'bg-white text-[#4A6085] border-[#CBE0FA] hover:border-[#1D4ED8] font-medium'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="contact-budget-active"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-xl bg-[#FDE047]"
                            />
                          )}
                          <span className="relative z-10">{range}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Brief */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0F1F45]">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share what kind of website or app you need, your goals, and when you would like to launch..."
                    className="w-full rounded-xl border border-[#CBE0FA] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F1F45] placeholder:text-[#7E92B2] focus:border-[#1D4ED8] focus:bg-white focus:outline-none resize-y transition-colors"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.15 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white font-semibold text-sm shadow-sm shadow-[#1D4ED8]/20 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {submitting ? 'Sending Message...' : 'Send Inquiry'}
                </motion.button>
              </form>
            )}
          </StaggerItem>
        </StaggerGroup>
      </div>
    </div>
  );
}
