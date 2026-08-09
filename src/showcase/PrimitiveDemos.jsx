import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Shelf } from '../lib/primitives/Book';
import { ClubContact } from '../lib/ClubContact';
import { CodeSnippet } from './CodeSnippet';

const SAMPLE_BOOKS = [
  { title: 'Constitution', tone: 'amber', width: 18, height: 84 },
  { title: 'Minutes 2025', tone: 'clay', width: 22, height: 92, lean: -4 },
  { title: 'Bylaws', tone: 'rose', width: 16, height: 78 },
  { title: 'Archive I', tone: 'emerald', width: 20, height: 88 },
  { title: 'Archive II', tone: 'indigo', width: 18, height: 82, lean: 3 },
];

export function BookDemo() {
  const [key, setKey] = useState(0);

  return (
    <div className="rounded-lg border p-4" style={{ borderColor: 'var(--ds-border)', background: 'var(--ds-surface)' }}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--ds-text)' }}>Book / Shelf primitive</h3>
        <button
          type="button"
          onClick={() => setKey((k) => k + 1)}
          className="flex cursor-pointer items-center gap-1 rounded border px-2 py-1 text-xs transition-[scale,border-color] hover:border-[var(--ds-border-strong)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2"
          style={{ borderColor: 'var(--ds-border)', color: 'var(--ds-text-secondary)' }}
        >
          <RotateCcw className="h-3 w-3" /> Replay
        </button>
      </div>
      <svg key={key} viewBox="0 0 160 130" className="h-40 w-full">
        <Shelf books={SAMPLE_BOOKS} baseline={120} animate="playing" />
        <rect x="0" y="120" width="160" height="4" fill="var(--ds-border-strong)" />
      </svg>
      <div className="mt-3">
        <CodeSnippet code={`<svg viewBox="0 0 160 130">\n  <Shelf books={[{ title, tone, width, height }, ...]} baseline={120} animate="playing" />\n</svg>`} />
      </div>
    </div>
  );
}

export function ClubContactDemo() {
  return (
    <div className="rounded-lg border p-4" style={{ borderColor: 'var(--ds-border)', background: 'var(--ds-surface)' }}>
      <h3 className="mb-3 text-sm font-semibold" style={{ color: 'var(--ds-text)' }}>ClubContact</h3>
      <div style={{ '--club-accent-light': '#3b6af5', '--club-accent-dark': '#8fb2ff' }}>
        <ClubContact
          clubSlug="demo-club"
          email="demo-club@example.edu"
          instagram={{ url: 'https://instagram.com/example', label: '@example' }}
          linkedin={{ url: 'https://linkedin.com/company/example', label: 'Example Club' }}
        />
      </div>
      <div className="mt-3">
        <CodeSnippet code={`<ClubContact\n  clubSlug="astronomy-club"\n  email="astronomy@example.edu"\n  instagram={{ url: '...', label: '@astronomyclub' }}\n  linkedin={{ url: '...', label: 'Astronomy Club' }}\n/>`} />
      </div>
    </div>
  );
}
