import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks, site } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { ease, pop } from '../lib/motion';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = (e) => e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Asosiy navigatsiya"
        className={`relative mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-3 transition-all duration-300 sm:px-4 2xl:max-w-7xl ${
          scrolled || open ? 'glass bg-card/70' : 'border border-transparent'
        }`}
      >
        <a
          href="#home"
          className="flex min-h-[44px] items-center gap-3 rounded-xl"
          onClick={() => setOpen(false)}
          aria-label={`${site.name} — bosh sahifa`}
        >
          <Logo />
          <span className="hidden font-display text-lg font-bold text-fg xs:inline">{site.name}</span>
        </a>

        <ul data-tour="nav" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`link-underline inline-flex min-h-[44px] items-center px-3 text-sm font-medium transition-all duration-300 lg:px-4 ${
                  active === link.id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={menuBtnRef}
            type="button"
            data-tour="nav"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="icon-btn border border-line/10 bg-card/50 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'menu'}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2, ease }}
                className="flex"
              >
                {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              variants={pop}
              initial="hidden"
              animate="show"
              exit="exit"
              style={{ transformOrigin: 'top right' }}
              className="glass absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-2xl bg-card/95 p-2 md:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.04 * i, ease }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? 'true' : undefined}
                      className={`flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-all duration-300 hover:bg-line/5 ${
                        active === link.id ? 'bg-line/5 text-fg' : 'text-muted'
                      }`}
                    >
                      {active === link.id && (
                        <span className="mr-3 h-2 w-2 rounded-full bg-brand-gradient" aria-hidden="true" />
                      )}
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 -z-10 bg-black/30 backdrop-blur-[2px] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </header>
  );
}
