import React from 'react';
import {
  ArrowRight,
  Handshake,
  Lock,
  Shield,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { useTilt3D } from '../hooks/useTilt3D';

export interface WhatWeDoSectionProps {
  onRequestB2BPilot: (topic?: string) => void;
}

interface PillarCardProps {
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  title: string;
  body: string;
  accentVar: string;
  softVar: string;
  decorColor: string;
}

const PillarCard: React.FC<PillarCardProps> = ({
  icon: Icon,
  title,
  body,
  accentVar,
  softVar,
  decorColor,
}) => {
  const { ref, style, handlers } = useTilt3D<HTMLElement>({
    maxDeg: 2.5,
    perspective: 1000,
    hoverScale: 1.005,
  });

  return (
    <article
      ref={ref}
      {...handlers}
      style={{
        ...style,
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
      className="specular-sheen relative overflow-hidden rounded-2xl border p-6 sm:p-7 card-3d"
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 opacity-85"
      >
        <polygon points="18,0 64,0 64,46 38,26" fill={decorColor} fillOpacity="0.12" />
        <polygon points="38,0 64,0 64,26" fill={decorColor} fillOpacity="0.22" />
      </svg>

      <div
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4"
        style={{ backgroundColor: softVar, color: accentVar }}
      >
        <Icon className="w-5 h-5" aria-hidden={true} />
      </div>

      <h3
        className="font-display text-xl font-bold tracking-tight"
        style={{ color: 'var(--ink-primary)' }}
      >
        {title}
      </h3>
      <p
        className="mt-2.5 text-sm sm:text-base leading-relaxed max-w-[62ch]"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {body}
      </p>
    </article>
  );
};

const COMMERCIAL_BENEFITS = [
  {
    id: 'conversie',
    title: 'Hogere conversie zonder frictie',
    description:
      'Geen verplichte portals of opdringerige cookie-walls betekent dat bezoekers en zakelijke beslissers direct toegang hebben tot je tool of aanbod.',
    icon: TrendingUp,
    accentVar: 'var(--accent-cobalt)',
    softVar: 'var(--accent-cobalt-soft)',
  },
  {
    id: 'vertrouwen',
    title: 'Direct vertrouwen bij B2B- en B2C-klanten',
    description:
      'Vooral bij hoog-ticket B2B-contracten en partnerschappen geeft aantoonbare AVG-compliance (GDPR) de doorslag bij de inkoop- en juridische afdeling.',
    icon: Handshake,
    accentVar: 'var(--accent-emerald)',
    softVar: 'var(--accent-emerald-soft)',
  },
  {
    id: 'laadtijden',
    title: 'Razendsnelle laadtijden',
    description:
      'Zonder zware advertentietrackers zijn onze webapps extreem licht. Dat zorgt voor een betere gebruikerservaring én betere posities in zoekmachines.',
    icon: Zap,
    accentVar: 'var(--accent-teal)',
    softVar: 'var(--accent-teal-soft)',
  },
  {
    id: 'toekomstbestendig',
    title: 'Toekomstbestendig en risicovrij',
    description:
      'Je bent direct voorbereid op strengere Europese wetgeving en minimaliseert de kans op datalekken of boetes, zonder dat je achteraf dure aanpassingen hoeft te doen.',
    icon: Shield,
    accentVar: 'var(--accent-cobalt)',
    softVar: 'var(--accent-cobalt-soft)',
  },
] as const;

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({ onRequestB2BPilot }) => {
  const { ref: sectionRef, revealClass } = useReveal<HTMLDivElement>();

  return (
    <section
      id="wat-doen-wij"
      aria-labelledby="what-we-do-heading"
      className="py-16 sm:py-20 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div ref={sectionRef} className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${revealClass}`}>
        <div className="max-w-3xl mb-10">
          <p
            className="text-xs font-bold uppercase tracking-wider mb-2"
            style={{ color: 'var(--accent-cobalt)' }}
          >
            Wat doen wij
          </p>
          <h2
            id="what-we-do-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--ink-primary)' }}
          >
            Privacy by Design bij Qrispon
          </h2>
          <p
            className="mt-2.5 text-lg font-semibold leading-snug"
            style={{ color: 'var(--accent-teal)' }}
          >
            Lichte, EU-conforme webapps die direct converteren — zonder datahonger.
          </p>
          <p
            className="mt-3 text-base leading-relaxed max-w-[65ch]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Qrispon bouwt razendsnelle, EU-conforme webapps op eigen domeinen. Van hoog-ticket
            B2B-jaarcontracten en B2B2C-partnerschappen tot directe consumententools — volledig
            zonder advertentietrackers of verplichte portals.
          </p>
        </div>

        {/* Wat is Privacy by Design? + Waarom Qrispon hiervoor kiest */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <PillarCard
            icon={ShieldCheck}
            title="Wat is Privacy by Design?"
            body="Bij de meeste digitale tools wordt privacy pas achteraf toegevoegd via een juridische disclaimer of een irritante cookiebanner. Privacy by Design draait dat proces om: gegevensbescherming vormt het fundament van onze architectuur vanaf de allereerste regel code. Wij verzamelen simpelweg geen data die niet strikt noodzakelijk is voor de werking van de app."
            accentVar="var(--accent-emerald)"
            softVar="var(--accent-emerald-soft)"
            decorColor="#10B981"
          />
          <PillarCard
            icon={Lock}
            title="Waarom Qrispon hiervoor kiest"
            body="Wij geloven dat krachtige software niet ten koste hoeft te gaan van de privacy van je gebruikers. Door privacy standaard in het ontwerp te verankeren, bouwen we applicaties die van nature licht, veilig en transparant zijn. Geen overbodige scripts van derden, geen verborgen datastromen, maar maximale controle op je eigen domein."
            accentVar="var(--accent-teal)"
            softVar="var(--accent-teal-soft)"
            decorColor="#06B6D4"
          />
        </div>

        {/* De commerciële voordelen voor jouw organisatie */}
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <h3
            className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-6"
            style={{ color: 'var(--ink-primary)' }}
          >
            De commerciële voordelen voor jouw organisatie
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {COMMERCIAL_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.id}
                  className="rounded-xl border p-5 flex items-start gap-4"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0 mt-0.5"
                    style={{ backgroundColor: benefit.softVar, color: benefit.accentVar }}
                  >
                    <Icon className="w-5 h-5" aria-hidden={true} />
                  </span>
                  <div className="min-w-0">
                    <h4
                      className="font-display text-base font-bold leading-snug"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {benefit.title}
                    </h4>
                    <p
                      className="mt-1.5 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Closing CTA */}
          <div
            className="mt-6 rounded-xl border p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
            style={{
              backgroundColor: 'var(--accent-cobalt-soft)',
              borderColor: 'var(--accent-cobalt-border)',
            }}
          >
            <p
              className="text-sm sm:text-base font-medium leading-relaxed max-w-[65ch]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Klaar voor software die vóór je werkt in plaats van data te verzamelen? Ontdek wat
              een lichte, privacy-vriendelijke webapp op jouw eigen domein kan betekenen.
            </p>
            <button
              type="button"
              onClick={() => onRequestB2BPilot('Eigen-domein Privacy-by-Design webapp')}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0052CC] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#003D99] transition-colors"
            >
              <span>Ontdek jouw eigen-domein webapp</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
