import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CaseStudy, RoutePath, ServiceCategory } from './data/studioData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import { ScrollProgressBar } from './components/ScrollPrimitives';
import HomePage from './pages/HomePage';

const WorkPage = lazy(() => import('./pages/WorkPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const StudioPage = lazy(() => import('./pages/StudioPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const VALID_ROUTES: RoutePath[] = ['/', '/work', '/services', '/studio', '/contact'];

function parseRouteFromHash(): RoutePath {
  const hash = window.location.hash.replace(/^#/, '') as RoutePath;
  return VALID_ROUTES.includes(hash) ? hash : '/';
}

function PageLoadingSkeleton() {
  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 space-y-6" aria-busy="true">
      <div className="h-6 w-40 rounded bg-[#E4F1FF]" />
      <div className="h-12 w-3/4 max-w-xl rounded-lg bg-[#E4F1FF]" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="h-64 rounded-2xl bg-[#F2F8FF]" />
        <div className="h-64 rounded-2xl bg-[#F2F8FF]" />
      </div>
    </div>
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash() : '/'
  );
  const [prefillService, setPrefillService] = useState<ServiceCategory | undefined>(undefined);
  const [activeProject, setActiveProject] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: RoutePath, service?: ServiceCategory) => {
    setPrefillService(service);
    setCurrentRoute(route);
    if (window.location.hash !== `#${route}`) {
      window.location.hash = route === '/' ? '' : `#${route}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0F1F45]">
        <ScrollProgressBar />
        <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentRoute === '/' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onSelectProject={(project) => setActiveProject(project)}
                />
              )}

              {currentRoute !== '/' && (
                <Suspense fallback={<PageLoadingSkeleton />}>
                  {currentRoute === '/work' && (
                    <WorkPage
                      onSelectProject={(project) => setActiveProject(project)}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {currentRoute === '/services' && (
                    <ServicesPage
                      initialService={prefillService}
                      onNavigate={handleNavigate}
                    />
                  )}
                  {currentRoute === '/studio' && <StudioPage onNavigate={handleNavigate} />}
                  {currentRoute === '/contact' && (
                    <ContactPage initialService={prefillService} />
                  )}
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />

        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onCommission={(service) => handleNavigate('/contact', service)}
        />

        <WhatsAppWidget />
      </div>
    </MotionConfig>
  );
}
