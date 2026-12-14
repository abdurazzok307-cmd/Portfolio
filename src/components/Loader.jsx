import { motion } from 'framer-motion';
import { ease } from '../lib/motion';

export default function Loader({ duration = 1.3 }) {
  return (
    <motion.div
      role="status"
      aria-label="Sayt yuklanmoqda"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.4, ease } }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 bg-bg"
    >
      <div className="relative h-28 w-28">
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, ease: 'linear', repeat: Infinity }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="loader-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgb(var(--color-line) / 0.08)" strokeWidth="3" />
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="url(#loader-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="90 200"
          />
        </motion.svg>

        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.4, ease }}
          className="absolute inset-4 flex items-center justify-center rounded-2xl bg-brand-gradient font-display text-4xl font-bold text-white shadow-2xl shadow-brand-2/40"
          aria-hidden="true"
        >
          A
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease }}
        className="flex flex-col items-center gap-3"
      >
        <p className="font-display text-xl font-bold">
          <span className="gradient-text">Abdurazzoq</span>
        </p>
        <div className="h-1 w-40 overflow-hidden rounded-full bg-line/10" aria-hidden="true">
          <motion.div
            className="h-full rounded-full bg-brand-gradient"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration, ease }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
