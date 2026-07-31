import React from 'react';
import { CodeSnippet } from './CodeSnippet';

function HeroCard({ name, slug, Component }) {
  return (
    <div
      className="overflow-hidden rounded-lg border shadow-sm"
      style={{ borderColor: 'var(--ds-border)', background: 'var(--ds-surface)' }}
    >
      <div className="p-4">
        <Component />
      </div>
      <div className="flex items-center justify-between border-t px-4 py-2" style={{ borderColor: 'var(--ds-border)' }}>
        <span className="text-sm font-medium" style={{ color: 'var(--ds-text)' }}>{name}</span>
        <code className="text-xs" style={{ color: 'var(--ds-text-tertiary)' }}>{`<${Component.displayName || Component.name} />`}</code>
      </div>
    </div>
  );
}

export function HeroGallery({ heroes }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {heroes.map(({ slug, name, Component }) => (
        <HeroCard key={slug} slug={slug} name={name} Component={Component} />
      ))}
    </div>
  );
}

export function HeroUsageSnippet() {
  return (
    <CodeSnippet
      code={`import { AstronomyHero } from 'campus-club-ui/lib/clubs/AstronomyHero';

<AstronomyHero />
// That's it — the hero manages its own play-once/still-on-scroll/
// hover-replay/reduced-motion behavior internally via useIntroMotion.`}
    />
  );
}
