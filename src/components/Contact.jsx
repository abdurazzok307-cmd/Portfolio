import { useCallback, useRef, useState } from 'react';
import { FaGithub, FaInstagram, FaTelegramPlane } from 'react-icons/fa';
import { FiArrowUpRight, FiLoader, FiSend, FiTrash2 } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';
import { site } from '../data/site';
import ConfirmModal from './ConfirmModal';
import { Reveal, RevealGroup, RevealItem } from './Reveal';
import SectionTitle from './SectionTitle';

const channels = [
  {
    key: 'telegram',
    label: 'Telegram',
    icon: FaTelegramPlane,
    hint: 'tezroq javob beraman',
    tone: 'from-[#2AABEE] to-[#229ED9]',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    icon: FaInstagram,
    hint: 'kundalik',
    tone: 'from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
  },
  {
    key: 'github',
    label: 'GitHub',
    icon: FaGithub,
    hint: 'kodlarim',
    tone: 'from-slate-600 to-slate-800',
  },
];

const empty = { name: '', contact: '', message: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Ismingizni kiriting (kamida 2 ta harf).';
  if (!values.contact.trim()) errors.contact = 'Telegram username yoki email manzilingizni kiriting.';
  if (values.message.trim().length < 10) errors.message = 'Xabar kamida 10 ta belgidan iborat bo\'lsin.';
  return errors;
}

export default function Contact() {
  const toast = useToast();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const formRef = useRef(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const send = useCallback(
    async (data) => {
      if (!site.formEndpoint) {
        toast.warning(
          "Forma hali ulanmagan. Iltimos, hozircha Telegram orqali yozing — tez javob beraman.",
          {
            title: 'Forma sozlanmagan',
            action: { label: "Telegram'ni ochish", onClick: () => window.open(site.socials.telegram.url, '_blank', 'noopener') },
            duration: 7000,
          }
        );
        return;
      }
      setSending(true);
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        toast.success("Xabaringiz yuborildi! Tez orada javob beraman.", { title: 'Rahmat!' });
        setValues(empty);
      } catch {
        toast.error("Xabarni yuborib bo'lmadi. Internet aloqasini tekshirib, qayta urinib ko'ring.", {
          title: 'Yuborilmadi',
          action: { label: 'Qayta urinish', onClick: () => send(data) },
          duration: 8000,
        });
      } finally {
        setSending(false);
      }
    },
    [toast]
  );

  const onSubmit = (e) => {
    e.preventDefault();
    if (sending) return;
    if (formRef.current?.elements._gotcha?.value) return;

    const errs = validate(values);
    setErrors(errs);
    const firstInvalid = Object.keys(errs)[0];
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus();
      toast.error("Iltimos, qizil bilan belgilangan maydonlarni to'g'rilang.", { title: "Forma to'liq emas" });
      return;
    }
    send({ name: values.name.trim(), contact: values.contact.trim(), message: values.message.trim() });
  };

  const askClear = () => {
    const hasText = Object.values(values).some((v) => v.trim());
    if (!hasText) {
      toast.warning("Forma allaqachon bo'sh.", { title: 'Tozalashga hojat yo\'q' });
      return;
    }
    setConfirmOpen(true);
  };

  const closeConfirm = useCallback(() => setConfirmOpen(false), []);
  const confirmClear = () => {
    setValues(empty);
    setErrors({});
    setConfirmOpen(false);
    toast.success('Forma tozalandi.');
  };

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  const errorText = (name) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-danger">
        {errors[name]}
      </p>
    );

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-page">
        <SectionTitle
          id="contact-title"
          title="Bog'lanish"
          description="Ish taklifi, loyiha yoki shunchaki savol bo'lsa yozing. Telegram'da tezroq javob beraman."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          <RevealGroup as="ul" className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            {channels.map(({ key, label, icon: Icon, hint, tone }) => {
              const s = site.socials[key];
              const soon = !s.url || s.url === '#';
              return (
                <RevealItem as="li" key={key}>
                  <a
                    href={s.url}
                    target={soon ? undefined : '_blank'}
                    rel={soon ? undefined : 'noopener noreferrer'}
                    onClick={
                      soon
                        ? (e) => {
                            e.preventDefault();
                            toast.info(`${label} sahifam tez orada qo'shiladi.`);
                          }
                        : undefined
                    }
                    aria-label={soon ? `${label} — tez orada` : `${label}: ${s.handle}`}
                    className={`card card-interactive group flex items-center gap-4 p-4 sm:p-5 ${soon ? 'opacity-70' : ''}`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 ${tone}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-lg font-semibold text-fg">{label}</span>
                      <span className="block truncate text-sm text-muted">
                        {soon ? 'Tez orada' : s.handle} · {hint}
                      </span>
                    </span>
                    <FiArrowUpRight
                      className="h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      aria-hidden="true"
                    />
                  </a>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal className="min-w-0 lg:col-span-3" delay={0.1}>
            <form ref={formRef} onSubmit={onSubmit} noValidate className="card p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-fg">
                    Ismingiz
                  </label>
                  <input {...field('name')} type="text" autoComplete="name" placeholder="Ismingiz" className="input" />
                  {errorText('name')}
                </div>
                <div>
                  <label htmlFor="contact-contact" className="mb-2 block text-sm font-medium text-fg">
                    Telegram yoki email
                  </label>
                  <input
                    {...field('contact')}
                    type="text"
                    autoComplete="email"
                    placeholder="@username yoki email"
                    className="input"
                  />
                  {errorText('contact')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-fg">
                    Xabar
                  </label>
                  <textarea
                    {...field('message')}
                    rows={5}
                    placeholder="Loyihangiz yoki savolingiz haqida qisqacha yozing..."
                    className="input resize-y"
                  />
                  {errorText('message')}
                </div>
              </div>

              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="mt-6 flex flex-col-reverse gap-3 xs:flex-row xs:justify-end">
                <button type="button" onClick={askClear} className="btn btn-ghost group">
                  <FiTrash2 className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
                  Tozalash
                </button>
                <button type="submit" disabled={sending} className="btn btn-primary group">
                  {sending ? (
                    <>
                      <FiLoader className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Yuborilmoqda...
                    </>
                  ) : (
                    <>
                      Yuborish
                      <FiSend
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Formani tozalaysizmi?"
        description="Yozgan barcha matningiz o'chib ketadi. Bu amalni ortga qaytarib bo'lmaydi."
        confirmText="Ha, tozalash"
        onConfirm={confirmClear}
        onCancel={closeConfirm}
      />
    </section>
  );
}
