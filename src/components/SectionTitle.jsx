import { motion } from 'framer-motion';
import { useId } from 'react';
import { ease, viewportOnce } from '../lib/motion';
import { RevealGroup, RevealItem } from './Reveal';

export default function SectionTitle({ title, description, id }) {
  const gradId = `line${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <RevealGroup className="mb-10 max-w-2xl sm:mb-14">
      <RevealItem as="h2" id={id} className="relative inline-block text-3xl font-bold text-fg sm:text-4xl lg:text-5xl">
        {title}
        <svg
          className="absolute -bottom-3 left-0 h-3 w-full overflow-visible"
          viewBox="0 0 200 12"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path
            d="M2 8 C 40 2, 70 11, 105 6 S 170 2, 198 7"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, delay: 0.2, ease }}
          />
          <defs>
            <linearGradient id={gradId} x1="0" x2="1">
              <stop offset="0" style={{ stopColor: 'rgb(var(--brand-1))' }} />
              <stop offset="1" style={{ stopColor: 'rgb(var(--brand-3))' }} />
            </linearGradient>
          </defs>
        </svg>
      </RevealItem>
      {description && (
        <RevealItem as="p" className="mt-6 text-base text-muted sm:text-lg">
          {description}
        </RevealItem>
      )}
    </RevealGroup>
  );
}
