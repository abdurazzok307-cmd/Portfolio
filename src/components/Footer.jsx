import { FiArrowUp, FiCompass } from 'react-icons/fi';
import { navLinks, site } from '../data/site';
import { SocialLinks } from './Hero';
import Logo from './Logo';

export default function Footer({ onRestartTour }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line/10 bg-card/30 backdrop-blur">
      <div className="container-page py-12 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex min-h-[44px] items-center gap-3 rounded-xl">
              <Logo />
              <span className="font-display text-lg font-bold text-fg">{site.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">Full Stack Developer</p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Pastki navigatsiya">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-fg">Bo'limlar</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="link-underline inline-flex min-h-[44px] items-center text-sm text-muted transition-all duration-300 hover:text-fg"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start gap-4 border-t border-line/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {year} {site.name}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={onRestartTour} className="btn btn-ghost btn-sm group">
              <FiCompass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              Yo'riqnomani qayta ko'rish
            </button>
            <a href="#home" aria-label="Sahifa boshiga qaytish" className="icon-btn group border border-line/10">
              <FiArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
