import { motion } from 'framer-motion';
import { FiRefreshCw, FiWifiOff } from 'react-icons/fi';
import { fadeUp } from '../lib/motion';

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="card mx-auto flex max-w-md flex-col items-center px-6 py-12 text-center sm:px-10"
    >
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-brand-gradient opacity-30 blur-2xl" aria-hidden="true" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-line/10 bg-card">
          <Icon className="h-9 w-9 text-brand-2" aria-hidden="true" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-fg">{title}</h3>
      <p className="mt-2 text-muted">{text}</p>
      {action && (
        <button type="button" onClick={action.onClick} className="btn btn-primary mt-6">
          {action.icon && <action.icon className="h-4 w-4" aria-hidden="true" />}
          {action.label}
        </button>
      )}
    </motion.div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <motion.div
      role="alert"
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="card mx-auto flex max-w-md flex-col items-center px-6 py-12 text-center sm:px-10"
    >
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-danger/10 text-danger">
        <FiWifiOff className="h-9 w-9" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-bold text-fg">Ma'lumotni yuklab bo'lmadi</h3>
      <p className="mt-2 text-muted">
        {message ?? "Internet aloqasini tekshiring va birozdan so'ng qayta urinib ko'ring."}
      </p>
      <button type="button" onClick={onRetry} className="btn btn-primary mt-6">
        <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
        Qayta urinish
      </button>
    </motion.div>
  );
}
