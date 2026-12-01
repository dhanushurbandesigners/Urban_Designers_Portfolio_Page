import { ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react';
import { BRAND, RoutePath, SERVICES, ServiceCategory } from '../data/studioData';
import { StaggerGroup, StaggerItem } from './ScrollPrimitives';

interface FooterProps {
  onNavigate: (route: RoutePath, prefillService?: ServiceCategory) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#F4F9FF] to-[#E8F3FF] text-[#0F1F45] border-t border-[#CBE0FA]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-12 pb-24 sm:py-16">
        <StaggerGroup
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#CBE0FA]"
        >
          {/* Brand Column */}
          <StaggerItem yOffset={22} className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#FDE047] overflow-hidden border border-[#FACC15] flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src={BRAND.logos.yellowBg}
                  alt="URBAN DESIGNERS official logo"
                  className="w-full h-full object-cover scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-display font-bold text-xl tracking-tight text-[#0F1F45]">
                  {BRAND.name}
                </p>
                <p className="text-sm text-[#1D4ED8] font-semibold">{BRAND.tagline}</p>
              </div>
            </div>

            <p className="text-sm text-[#4A6085] leading-relaxed max-w-md">
              We design and build fast websites, easy-to-use mobile apps, and clear customer
              experiences that help your business grow online.
            </p>
          </StaggerItem>

          {/* Navigation Column */}
          <StaggerItem yOffset={22} className="md:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-sm text-[#0F1F45]">Studio</h3>
            <ul className="space-y-2.5 text-sm text-[#4A6085]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer"
                >
                  Selected Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/studio')}
                  className="hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer"
                >
                  About Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="hover:text-[#1D4ED8] font-medium transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Services Column */}
          <StaggerItem yOffset={22} className="md:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-sm text-[#0F1F45]">Services</h3>
            <ul className="space-y-2.5 text-sm text-[#4A6085]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services', service.title)}
                    className="hover:text-[#1D4ED8] font-medium transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Direct Contact Details Column */}
          <StaggerItem yOffset={22} className="md:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm text-[#0F1F45]">Direct Contact</h3>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-2.5 text-[#0F1F45] font-medium hover:text-[#1D4ED8] transition-colors group"
              >
                <Mail className="w-4 h-4 mt-0.5 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                <span className="break-all">{BRAND.email}</span>
              </a>

              <div className="space-y-2 pt-1">
                {BRAND.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={`tel:+91${phone.raw}`}
                    className="flex items-center gap-2.5 text-[#0F1F45] font-medium hover:text-[#1D4ED8] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>

              <a
                href={`https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(
                  'Hello URBAN DESIGNERS team, I have a quick inquiry.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline pt-1"
              >
                Chat on WhatsApp ({BRAND.phones[0].raw})
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={BRAND.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#0F1F45] font-medium hover:text-[#1D4ED8] transition-colors pt-1"
              >
                <Instagram className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                <span>Instagram ({BRAND.instagram.handle})</span>
              </a>
            </div>
          </StaggerItem>
        </StaggerGroup>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A6085]">
          <p>© {year} {BRAND.name}. All rights reserved.</p>
          <p className="font-medium text-[#0F1F45]">
            Web Development · Mobile Apps · UI/UX Design · Interface Design
          </p>
        </div>
      </div>
    </footer>
  );
}
