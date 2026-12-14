import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FiFolder, FiSearch, FiSend, FiX } from 'react-icons/fi';
import { ease } from '../lib/motion';
import { fetchProjects } from '../lib/projectsService';
import ProjectCard, { ProjectCardSkeleton } from './ProjectCard';
import { Reveal } from './Reveal';
import SectionTitle from './SectionTitle';
import { EmptyState, ErrorState } from './StateViews';

const ALL = 'Barchasi';

export default function Projects() {
  const [status, setStatus] = useState('loading');
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState(ALL);
  const [query, setQuery] = useState('');

  const load = useCallback(() => {
    setStatus('loading');
    fetchProjects()
      .then((data) => {
        setItems(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const tags = useMemo(() => [ALL, ...new Set(items.flatMap((p) => p.tags))], [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (p) =>
        (filter === ALL || p.tags.includes(filter)) &&
        (!q || `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q))
    );
  }, [items, filter, query]);

  const resetFilters = () => {
    setFilter(ALL);
    setQuery('');
  };

  let content;
  if (status === 'loading') {
    content = (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loyihalar yuklanmoqda">
        {[0, 1, 2].map((i) => (
          <ProjectCardSkeleton key={i} />
        ))}
      </div>
    );
  } else if (status === 'error') {
    content = <ErrorState onRetry={load} />;
  } else if (items.length === 0) {
    content = (
      <EmptyState
        icon={FiFolder}
        title="Hali hech narsa yo'q"
        text={
          import.meta.env.DEV
            ? "Birinchi loyihangizni src/data/projects.js fayliga qo'shing — u shu yerda paydo bo'ladi."
            : "Loyihalar tez orada shu yerda paydo bo'ladi. Hozircha men bilan bog'lanishingiz mumkin."
        }
        action={{
          label: "Bog'lanish",
          icon: FiSend,
          onClick: () => document.getElementById('contact')?.scrollIntoView(),
        }}
      />
    );
  } else {
    content = (
      <>
        <Reveal className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Texnologiya bo'yicha saralash"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setFilter(tag)}
                aria-pressed={filter === tag}
                className={`min-h-[44px] shrink-0 rounded-xl px-4 text-sm font-medium transition-all duration-300 active:scale-[0.97] ${
                  filter === tag
                    ? 'bg-brand-gradient text-white shadow-lg shadow-brand-2/25'
                    : 'border border-line/10 bg-card/50 text-muted hover:border-line/20 hover:text-fg'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:max-w-xs">
            <span className="sr-only">Loyihalardan qidirish</span>
            <FiSearch
              className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Qidirish..."
              className="input pl-11"
            />
          </label>
        </Reveal>

        {visible.length === 0 ? (
          <EmptyState
            icon={FiSearch}
            title="Hech narsa topilmadi"
            text="Bu so'rov bo'yicha loyiha yo'q. Boshqa so'z bilan urinib ko'ring yoki filtrni tozalang."
            action={{ label: 'Filtrni tozalash', icon: FiX, onClick: resetFilters }}
          />
        ) : (
          <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease, delay: Math.min(i, 5) * 0.08 }}
                >
                  <ProjectCard project={project} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </>
    );
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-page">
        <SectionTitle
          id="projects-title"
          title="Loyihalar"
          description="O'rganish jarayonida va o'zimga kerak bo'lgani uchun qilgan ishlarim."
        />
        <div aria-busy={status === 'loading'}>
          {content}
        </div>
      </div>
    </section>
  );
}
