import { motion } from 'framer-motion';
import { FaGithub, FaInstagram, FaTelegramPlane } from 'react-icons/fa';
import { FiArrowDown, FiArrowRight, FiSend } from 'react-icons/fi';
import { site } from '../data/site';
import { useTypewriter } from '../hooks/useTypewriter';
import { ease, fadeUp, stagger } from '../lib/motion';

const socialItems = [
  { key: 'telegram', label: 'Telegram', icon: FaTelegramPlane },
  { key: 'instagram', label: 'Instagram', icon: FaInstagram },
  { key: 'github', label: 'GitHub', icon: FaGithub },
];

export function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socialItems.map(({ key, label, icon: Icon }) => {
        const s = site.socials[key];
        return (
          <li key={key}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${s.handle}`}
              title={label}
              className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line/10 bg-card/50 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-2/50 hover:text-fg"
            >
              <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function NowCard() {
  return (
    <div className="relative mx-auto w-full max-w-sm rotate-2 transition-transform duration-300 hover:rotate-0">
      <span
        className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 rounded-sm bg-brand-3/30 backdrop-blur-sm"
        aria-hidden="true"
      />
      <div className="card p-6 sm:p-8">
        <p className="font-hand text-3xl text-fg">hozir...</p>
        <ul className="mt-5 space-y-5">
          {site.now.map((item) => (
            <li key={item.label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{item.label}</p>
              <p className="mt-1 font-medium text-fg">{item.text}</p>
            </li>
          ))}
          <li className="flex items-center gap-2 border-t border-line/10 pt-5 text-sm text-muted">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            Yangi loyihalarga ochiqman
          </li>
        </ul>
      </div>
    </div>
  );
}

export default function Hero() {
  const typed = useTypewriter(site.roles);

  return (
    <section id="home" aria-label="Kirish" className="relative flex min-h-[100svh] items-center pb-16 pt-28 sm:pt-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <motion.div variants={stagger(0.1, 0.1)} initial="hidden" animate="show">
          <motion.h1 variants={fadeUp} className="font-bold leading-[1.05]">
            <span className="gradient-text block pb-2 text-[clamp(2.6rem,11vw,5.75rem)] 3xl:text-8xl">
              {site.name}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-2 min-h-[2.25rem] font-display text-xl font-semibold text-fg sm:min-h-[2.75rem] sm:text-3xl"
          >
            <span className="sr-only">{site.roles.join(', ')}</span>
            <span aria-hidden="true">
              {typed}
              <span className="animate-blink ml-0.5 inline-block w-[3px] translate-y-1 bg-accent align-baseline">
                &nbsp;
              </span>
            </span>
          </motion.p>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {site.heroText}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <a href="#projects" data-tour="projects-btn" className="btn btn-primary group">
              Loyihalarim
              <FiArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a href="#contact" data-tour="contact-btn" className="btn btn-secondary group">
              Bog'lanish
              <FiSend
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35, ease }}
        >
          <NowCard />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Pastga, Men haqimda bo'limiga o'tish"
        className="absolute bottom-6 left-1/2 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-line/10 text-muted transition-all duration-300 hover:text-fg sm:flex [@media(max-height:700px)]:hidden"
      >
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex"
        >
          <FiArrowDown className="h-5 w-5" />
        </motion.span>
      </a>
    </section>
  );
}
