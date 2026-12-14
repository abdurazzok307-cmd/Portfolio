import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Background from './components/Background';
import Contact from './components/Contact';
import CursorGlow from './components/CursorGlow';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Tour, { TOUR_KEY } from './components/Tour';
import { useToast } from './context/ToastContext';
import { ease } from './lib/motion';
import { storage } from './lib/storage';

const LOADER_KEY = 'loader-shown';
const LOADER_MS = 1300;

export default function App() {
  const toast = useToast();
  const [loading, setLoading] = useState(() => !storage.get(LOADER_KEY, true));
  const [tourOpen, setTourOpen] = useState(false);

  useEffect(() => {
    if (!loading) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => {
      setLoading(false);
      storage.set(LOADER_KEY, '1', true);
    }, reduce ? 300 : LOADER_MS);
    return () => clearTimeout(t);
  }, [loading]);

  useEffect(() => {
    if (loading || storage.get(TOUR_KEY)) return undefined;
    const t = setTimeout(() => setTourOpen(true), 900);
    return () => clearTimeout(t);
  }, [loading]);

  const closeTour = useCallback(
    (completed) => {
      setTourOpen(false);
      storage.set(TOUR_KEY, '1');
      if (completed) toast.success("Tayyor! Endi saytni bemalol ko'rib chiqing.", { title: 'Xush kelibsiz 👋' });
    },
    [toast]
  );

  const restartTour = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTimeout(() => setTourOpen(true), 100);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[300] rounded-xl bg-card px-4 py-3 font-semibold text-fg shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Asosiy kontentga o'tish
      </a>

      <Background />
      <CursorGlow />

      <AnimatePresence>{loading && <Loader key="loader" duration={LOADER_MS / 1000 - 0.2} />}</AnimatePresence>

      {!loading && (
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
        >
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
          <Footer onRestartTour={restartTour} />
        </motion.div>
      )}

      <Tour open={tourOpen} onClose={closeTour} />
    </MotionConfig>
  );
}
