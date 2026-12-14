import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FiAlertTriangle } from 'react-icons/fi';
import { ease, pop } from '../lib/motion';

export default function ConfirmModal({
  open,
  title,
  description,
  confirmText = 'Ha, davom etish',
  cancelText = 'Bekor qilish',
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const focusTimer = setTimeout(() => cancelRef.current?.focus(), 30);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll('button, [href], input, textarea, select');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [open, onCancel]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            onClick={onCancel}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-desc"
            variants={pop}
            initial="hidden"
            animate="show"
            exit="exit"
            className="glass relative w-full max-w-md rounded-2xl bg-card/95 p-6 sm:p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-danger/10 text-danger">
              <FiAlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 id="confirm-title" className="mt-4 text-xl font-bold text-fg">
              {title}
            </h2>
            <p id="confirm-desc" className="mt-2 text-muted">
              {description}
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button ref={cancelRef} type="button" onClick={onCancel} className="btn btn-ghost">
                {cancelText}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="btn bg-danger text-white shadow-lg shadow-danger/25 hover:-translate-y-0.5 hover:shadow-danger/40 active:scale-[0.97]"
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
