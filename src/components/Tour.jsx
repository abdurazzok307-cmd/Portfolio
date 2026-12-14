import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiArrowLeft, FiArrowRight, FiCheck, FiX } from 'react-icons/fi';
import { ease } from '../lib/motion';

export const TOUR_KEY = 'tour-seen';

const steps = [
  {
    target: 'nav',
    title: 'Navigatsiya',
    text: "Bu yerda bo'limlar o'rtasida tez o'tasiz: Men haqimda, Ko'nikmalar, Loyihalar va Bog'lanish.",
  },
  {
    target: 'theme',
    title: 'Tungi / kunduzgi rejim',
    text: "Bu yerda sayt rangini ko'zingizga qulay rejimga almashtirasiz. Tanlovingiz eslab qolinadi.",
  },
  {
    target: 'projects-btn',
    title: 'Loyihalarim',
    text: "Bu yerda mening ishlarimni ko'rasiz: har birida demo va manba kodi bor.",
  },
  {
    target: 'contact-btn',
    title: "Bog'lanish",
    text: "Bu yerda menga xabar yozasiz yoki Telegram va Instagram orqali bog'lanasiz.",
  },
];

const PAD = 8;
const TIP_W = 320;

function findTarget(name) {
  const list = document.querySelectorAll(`[data-tour="${name}"]`);
  for (const el of list) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return el;
  }
  return null;
}

export default function Tour({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState(null);
  const nextRef = useRef(null);
  const tipRef = useRef(null);
  const [tipH, setTipH] = useState(180);

  const current = steps[step];
  const last = step === steps.length - 1;

  const measure = useCallback(() => {
    const el = findTarget(current.target);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({ top: r.top, left: r.left, width: r.width, height: r.height });
  }, [current.target]);

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const el = findTarget(current.target);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 220) {
        el.scrollIntoView({ block: 'center', behavior: 'auto' });
      }
    }
    measure();
  }, [open, step, current.target, measure]);

  useEffect(() => {
    if (!open) return undefined;
    let raf = 0;
    const onChange = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    window.addEventListener('resize', onChange);
    window.addEventListener('scroll', onChange, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onChange);
      window.removeEventListener('scroll', onChange);
    };
  }, [open, measure]);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => nextRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open, step]);

  useEffect(() => {
    if (!open || !tipRef.current) return undefined;
    const ro = new ResizeObserver(([entry]) => setTipH(entry.target.offsetHeight));
    ro.observe(tipRef.current);
    return () => ro.disconnect();
  }, [open]);

  const finish = useCallback(
    (completed) => {
      onClose(completed);
    },
    [onClose]
  );

  const goNext = useCallback(() => {
    if (last) finish(true);
    else setStep((s) => s + 1);
  }, [last, finish]);

  const goBack = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') finish(false);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goBack();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, finish, goNext, goBack]);

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
  const width = Math.min(TIP_W, vw - 32);
  let tipTop = vh / 2 - tipH / 2;
  let tipLeft = vw / 2 - width / 2;
  if (rect) {
    const below = rect.top + rect.height + PAD + 12;
    tipTop = below + tipH < vh - 16 ? below : Math.max(16, rect.top - PAD - 12 - tipH);
    tipLeft = Math.min(Math.max(16, rect.left + rect.width / 2 - width / 2), vw - width - 16);
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="tour"
          className="fixed inset-0 z-[170]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease }}
        >
          {rect ? (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-xl ring-2 ring-brand-2"
              initial={{
                top: rect.top - PAD,
                left: rect.left - PAD,
                width: rect.width + PAD * 2,
                height: rect.height + PAD * 2,
              }}
              animate={{
                top: rect.top - PAD,
                left: rect.left - PAD,
                width: rect.width + PAD * 2,
                height: rect.height + PAD * 2,
              }}
              transition={{ duration: 0.35, ease }}
              style={{ boxShadow: '0 0 0 9999px rgb(0 0 0 / 0.62), 0 0 32px rgb(139 92 246 / 0.6)' }}
            />
          ) : (
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
          )}

          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full cursor-default"
            onClick={() => finish(false)}
          />

          <motion.div
            ref={tipRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
            aria-describedby="tour-text"
            initial={{ opacity: 0, scale: 0.95, top: tipTop, left: tipLeft }}
            animate={{ opacity: 1, scale: 1, top: tipTop, left: tipLeft }}
            transition={{ duration: 0.35, ease }}
            style={{ width }}
            className="glass absolute rounded-2xl bg-card/95 p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Qadam {step + 1} / {steps.length}
              </p>
              <button
                type="button"
                onClick={() => finish(false)}
                aria-label="Yo'riqnomani yopish"
                className="-m-3 inline-flex h-11 w-11 items-center justify-center rounded-xl text-muted transition-all duration-300 hover:bg-line/10 hover:text-fg"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2, ease }}
                aria-live="polite"
              >
                <h2 id="tour-title" className="mt-1 text-lg font-bold text-fg">
                  {current.title}
                </h2>
                <p id="tour-text" className="mt-1.5 text-sm leading-relaxed text-muted">
                  {current.text}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex gap-1.5" aria-hidden="true">
              {steps.map((s, i) => (
                <span
                  key={s.target}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === step ? 'w-6 bg-brand-gradient' : 'w-1.5 bg-line/20'
                  }`}
                />
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <button type="button" onClick={() => finish(false)} className="btn btn-ghost btn-sm -ml-2 px-3">
                O'tkazib yuborish
              </button>
              <div className="flex gap-2">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={goBack}
                    aria-label="Oldingi qadam"
                    className="icon-btn border border-line/10"
                  >
                    <FiArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <button ref={nextRef} type="button" onClick={goNext} className="btn btn-primary btn-sm">
                  {last ? (
                    <>
                      Tushunarli <FiCheck className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Keyingi <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
