import React from 'react';
import { Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useTilt3D } from '../hooks/useTilt3D';

interface ValueItem {
  id: string;
  title: string;
  description: string;
  accentColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CORE_VALUES: ValueItem[] = [
  {
    id: 'eenvoud-voorop',
    title: 'Eenvoud voorop',
    description:
      'Software hoort rust te geven, geen extra werk. Elke app doet één ding uitzonderlijk goed, zonder verwarrende menu’s of verborgen instellingen.',
    accentColor: '#06B6D4',
    icon: Compass,
  },
  {
    id: 'maatschappelijk-nut',
    title: 'Maatschappelijk nut',
    description:
      'Naast handige tools voor elke dag bouwen we toepassingen voor kwetsbare en belangrijke momenten: van mantelzorg tot nabestaandenondersteuning.',
    accentColor: '#10B981',
    icon: HeartHandshake,
  },
  {
    id: 'heldere-betrouwbaarheid',
    title: 'Heldere betrouwbaarheid',
    description:
      'Eerlijk over data, kosten en werking. Privacy by Design betekent dat gegevens zoveel mogelijk lokaal op jouw eigen apparaat blijven.',
    accentColor: '#0066FF',
    icon: ShieldCheck,
  },
];

const ValueCard: React.FC<{ value: ValueItem }> = ({ value }) => {
  const { ref, style, handlers } = useTilt3D<HTMLDivElement>({
    maxDeg: 4,
    perspective: 960,
    hoverScale: 1.01,
  });
  const Icon = value.icon;

  return (
    <article
      ref={ref}
      {...handlers}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
      className="relative overflow-hidden rounded-2xl border p-6 shadow-sm"
    >
      {/* Faceted geometric corner accent */}
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 opacity-85"
      >
        <polygon points="16,0 56,0 56,40 34,22" fill={value.accentColor} fillOpacity="0.14" />
        <polygon points="34,0 56,0 56,22" fill={value.accentColor} fillOpacity="0.28" />
      </svg>

      <div
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4"
        style={{ backgroundColor: `${value.accentColor}1A`, color: value.accentColor }}
      >
        <Icon className="w-5 h-5" />
      </div>

      <h3
        className="font-display text-lg font-bold tracking-tight"
        style={{ color: 'var(--ink-primary)' }}
      >
        {value.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        {value.description}
      </p>
    </article>
  );
};

export const MissionValues: React.FC = () => {
  return (
    <section
      id="missie"
      aria-labelledby="mission-heading"
      className="py-16 sm:py-24 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#10B981] mb-2">
            Missie &amp; Kernwaarden
          </p>
          <h2
            id="mission-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Technologie die zich aanpast aan de mens, niet andersom
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Veel digitale diensten zijn gebouwd rond advertenties, dataverzameling of eindeloze
            functielijsten. Qrispon kiest bewust voor het tegenovergestelde: compacte, betrouwbare
            apps die direct doen wat nodig is.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_VALUES.map((value) => (
            <ValueCard key={value.id} value={value} />
          ))}
        </div>
      </div>
    </section>
  );
};
