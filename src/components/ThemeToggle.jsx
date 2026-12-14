import { AnimatePresence, motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { ease } from '../lib/motion';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-tour="theme"
      aria-label={dark ? "Kunduzgi rejimga o'tish" : "Tungi rejimga o'tish"}
      title={dark ? 'Kunduzgi rejim' : 'Tungi rejim'}
      className="icon-btn group relative overflow-hidden border border-line/10 bg-card/50"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.25, ease }}
          className="flex"
        >
          {dark ? (
            <FiSun className="h-5 w-5 text-amber-300 transition-transform duration-300 group-hover:rotate-45" />
          ) : (
            <FiMoon className="h-5 w-5 text-brand-1 transition-transform duration-300 group-hover:-rotate-12" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
