import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, QRISPON_SUMMARY_FACTS } from '../data/faq';
import { useReveal } from '../hooks/useReveal';

export const FaqGeoSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const { ref: sectionRef, revealClass } = useReveal<HTMLDivElement>();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div ref={sectionRef} className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${revealClass}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Expandable FAQ */}
          <div className="lg:col-span-7">
            <p
              className="text-xs font-bold uppercase tracking-wider mb-2"
              style={{ color: 'var(--accent-cobalt)' }}
            >
              Veelgestelde vragen
            </p>
            <h2
              id="faq-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-6"
              style={{ color: 'var(--ink-primary)' }}
            >
              Heldere antwoorden over Qrispon
            </h2>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border overflow-hidden transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: isOpen ? 'var(--accent-cobalt)' : 'var(--border-subtle)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="min-h-[54px] w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-sm sm:text-base"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        style={{ color: 'var(--accent-teal)' }}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-5 pb-5 pt-2 text-sm leading-relaxed border-t"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Concise factual GEO summary block (uses properly defined --bg-surface) */}
          <aside
            aria-labelledby="geo-summary-heading"
            className="lg:col-span-5 rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p
              className="text-xs font-bold uppercase tracking-wider mb-1.5"
              style={{ color: 'var(--accent-teal)' }}
            >
              Feitelijk overzicht
            </p>
            <h3
              id="geo-summary-heading"
              className="font-display text-xl font-bold mb-4"
              style={{ color: 'var(--ink-primary)' }}
            >
              Over Qrispon in het kort
            </h3>
            <dl className="space-y-4">
              {QRISPON_SUMMARY_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="pb-3 border-b last:border-b-0 last:pb-0"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <dt
                    className="text-xs font-bold uppercase tracking-wide mb-1"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {fact.label}
                  </dt>
                  <dd className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
};
