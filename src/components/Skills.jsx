import { skills } from '../data/skills';
import { RevealGroup, RevealItem } from './Reveal';
import SectionTitle from './SectionTitle';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-page">
        <SectionTitle
          id="skills-title"
          title="Ko'nikmalar"
          description="Har kuni ishlatadiganlarim."
        />

        <RevealGroup as="ul" step={0.06} className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
          {skills.map(({ name, icon: Icon, color, note }) => (
            <RevealItem as="li" key={name}>
              <div className="card card-interactive group flex h-full flex-col items-center gap-3 p-4 text-center sm:flex-row sm:gap-4 sm:p-6 sm:text-left">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line/10 bg-line/5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 sm:h-14 sm:w-14"
                  style={color ? { color } : undefined}
                >
                  <Icon className={`h-6 w-6 sm:h-7 sm:w-7 ${color ? '' : 'text-fg'}`} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-base font-semibold text-fg sm:text-lg">{name}</span>
                  <span className="block text-xs text-muted sm:text-sm">{note}</span>
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
