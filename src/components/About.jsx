import { site } from '../data/site';
import CountUp from './CountUp';
import { RevealGroup, RevealItem } from './Reveal';
import SectionTitle from './SectionTitle';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <SectionTitle id="about-title" title="Men haqimda" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          <RevealGroup className="card p-6 sm:p-8 lg:col-span-3 lg:p-10">
            <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {site.about.map((p) => (
                <RevealItem as="p" key={p.slice(0, 24)}>
                  {p}
                </RevealItem>
              ))}
            </div>
            <RevealItem as="p" className="mt-6 -rotate-2 font-hand text-3xl text-brand-2">
              — Abdurazzoq
            </RevealItem>
          </RevealGroup>

          <RevealGroup
            as="ul"
            step={0.1}
            className="grid grid-cols-1 gap-4 xs:grid-cols-3 sm:gap-6 lg:col-span-2 lg:grid-cols-1"
          >
            {site.stats.map((s) => (
              <RevealItem as="li" key={s.label}>
                <div className="card card-interactive flex h-full flex-col justify-center p-6 text-center lg:flex-row lg:items-center lg:justify-start lg:gap-6 lg:text-left">
                  <span className="gradient-text font-display text-4xl font-bold sm:text-5xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </span>
                  <span className="mt-1 text-sm font-medium text-muted lg:mt-0 lg:text-base">{s.label}</span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
