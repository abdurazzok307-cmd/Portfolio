import { AnimatePresence, motion } from 'framer-motion';
import { FiAlertTriangle, FiCheckCircle, FiInfo, FiX, FiXCircle } from 'react-icons/fi';
import { ease } from '../lib/motion';

const styles = {
  success: { icon: FiCheckCircle, color: 'text-success', bar: 'bg-success', title: 'Muvaffaqiyatli' },
  error: { icon: FiXCircle, color: 'text-danger', bar: 'bg-danger', title: 'Xatolik' },
  warning: { icon: FiAlertTriangle, color: 'text-warning', bar: 'bg-warning', title: 'Diqqat' },
  info: { icon: FiInfo, color: 'text-accent', bar: 'bg-accent', title: "Ma'lumot" },
};

export default function Toaster({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      aria-relevant="additions"
      className="pointer-events-none fixed inset-x-4 top-4 z-[150] flex flex-col items-stretch gap-2 sm:left-auto sm:right-6 sm:top-6 sm:w-96"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const s = styles[t.type] ?? styles.info;
          const Icon = s.icon;
          return (
            <motion.div
              key={t.id}
              layout
              role={t.type === 'error' ? 'alert' : 'status'}
              initial={{ opacity: 0, y: -16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2, ease } }}
              transition={{ duration: 0.3, ease }}
              className="glass pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-2xl bg-card/90 p-4 pl-5"
            >
              <span className={`absolute inset-y-0 left-0 w-1 ${s.bar}`} aria-hidden="true" />
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${s.color}`} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-fg">{t.title ?? s.title}</p>
                <p className="mt-0.5 text-sm text-muted">{t.message}</p>
                {t.action && (
                  <button
                    type="button"
                    onClick={() => {
                      onDismiss(t.id);
                      t.action.onClick();
                    }}
                    className="mt-2 inline-flex min-h-[32px] items-center text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {t.action.label}
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(t.id)}
                aria-label="Xabarni yopish"
                className="-m-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted transition-all duration-300 hover:bg-line/10 hover:text-fg"
              >
                <FiX className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
