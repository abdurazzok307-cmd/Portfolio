import { useState } from 'react';
import { FiCode, FiExternalLink, FiImage } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';

const isEmptyLink = (url) => !url || url === '#';

function ProjectImage({ src, alt }) {
  const [status, setStatus] = useState(src ? 'loading' : 'error');

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-line/5">
      {status === 'loading' && <div className="skeleton absolute inset-0 rounded-none" aria-hidden="true" />}

      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-gradient text-white/90">
          <FiImage className="h-10 w-10" aria-hidden="true" />
          <span className="text-sm font-medium">Rasm tez orada</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width="640"
          height="400"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover transition-all duration-300 group-hover:scale-105 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

export default function ProjectCard({ project }) {
  const toast = useToast();
  const { title, description, image, tags, demo, code } = project;

  const handleSoon = (e, what) => {
    e.preventDefault();
    toast.warning(`"${title}" uchun ${what} hali joylanmagan. Tez orada qo'shiladi!`, {
      title: 'Hali tayyor emas',
    });
  };

  return (
    <article className="card card-interactive group flex h-full flex-col">
      <ProjectImage src={image} alt={`${title} loyihasining ko'rinishi`} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold text-fg">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted sm:text-base">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Ishlatilgan texnologiyalar">
          {tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={demo}
            target={isEmptyLink(demo) ? undefined : '_blank'}
            rel="noopener noreferrer"
            onClick={isEmptyLink(demo) ? (e) => handleSoon(e, 'demo') : undefined}
            aria-label={`${title} — demoni ko'rish`}
            className="btn btn-primary btn-sm"
          >
            <FiExternalLink className="h-4 w-4" aria-hidden="true" />
            Demo
          </a>
          <a
            href={code}
            target={isEmptyLink(code) ? undefined : '_blank'}
            rel="noopener noreferrer"
            onClick={isEmptyLink(code) ? (e) => handleSoon(e, 'manba kodi') : undefined}
            aria-label={`${title} — manba kodini ko'rish`}
            className="btn btn-secondary btn-sm"
          >
            <FiCode className="h-4 w-4" aria-hidden="true" />
            Kod
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="card flex h-full flex-col" aria-hidden="true">
      <div className="skeleton aspect-[16/10] rounded-b-none rounded-t-2xl" />
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="skeleton h-6 w-2/3" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
        <div className="mt-2 flex gap-2">
          <div className="skeleton h-6 w-16" />
          <div className="skeleton h-6 w-20" />
          <div className="skeleton h-6 w-14" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="skeleton h-11 rounded-xl" />
          <div className="skeleton h-11 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
