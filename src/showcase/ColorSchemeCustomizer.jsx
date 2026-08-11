// Live "try your own colors" control panel. Writes hex values straight to
// the --ds-primary-500/--ds-secondary-500/--ds-accent-500 custom properties
// on :root. Most club heroes carry their own fixed per-club accent
// (clubAccents.js), so on their own these three sliders would only visibly
// touch the showcase's own UI chrome — flips accent mode to "unified" too
// (the same mechanism useClubAccent already exposes for exactly this: every
// hero's --club-accent collapses to var(--ds-primary-500)), so changing
// Primary here actually re-colors every hero on the page, live, not just
// this panel's own swatches. Not persisted across reloads, not part of the
// library itself — showcase-only.

import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useAccentMode } from '../lib/useClubAccent';

const DEFAULTS = {
  primary: '#3b6af5',
  secondary: '#f77f0e',
  accent: '#218a5e',
};

const FIELDS = [
  { key: 'primary', label: 'Primary', varName: '--ds-primary-500' },
  { key: 'secondary', label: 'Secondary', varName: '--ds-secondary-500' },
  { key: 'accent', label: 'Accent', varName: '--ds-accent-500' },
];

function isValidHex(value) {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value);
}

export function ColorSchemeCustomizer() {
  const [values, setValues] = useState(DEFAULTS);
  const { mode, setAccentMode } = useAccentMode();
  const isUnified = mode === 'unified';

  const apply = (key, varName, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (isValidHex(value)) {
      document.documentElement.style.setProperty(varName, value);
    }
  };

  const reset = () => {
    setValues(DEFAULTS);
    FIELDS.forEach(({ varName }) => document.documentElement.style.removeProperty(varName));
  };

  return (
    <div
      className="flex flex-wrap items-center gap-4 rounded-lg border p-4 shadow-sm"
      style={{ borderColor: 'var(--ds-border)', background: 'var(--ds-surface)' }}
    >
      <span className="text-sm font-semibold" style={{ color: 'var(--ds-text)' }}>
        Try your own colors:
      </span>
      <label className="flex items-center gap-2 text-sm" style={{ color: 'var(--ds-text-secondary)' }}>
        <input type="checkbox" checked={isUnified} onChange={(e) => setAccentMode(e.target.checked ? 'unified' : 'per-club')} />
        Apply Primary to every hero (unified accent mode)
      </label>
      {FIELDS.map(({ key, label, varName }) => {
        const value = values[key];
        const invalid = value !== '' && !isValidHex(value);
        const errorId = `${key}-error`;
        return (
          <div key={key} className="flex flex-col gap-1">
            <label className="flex items-center gap-2 text-sm" style={{ color: 'var(--ds-text-secondary)' }}>
              {label}
              <input
                type="text"
                inputMode="text"
                spellCheck={false}
                value={value}
                onChange={(e) => apply(key, varName, e.target.value)}
                placeholder="#3b6af5"
                aria-invalid={invalid}
                aria-describedby={invalid ? errorId : undefined}
                className="w-24 rounded border px-2 py-1 font-mono text-xs"
                style={{
                  borderColor: invalid ? 'var(--ds-error)' : 'var(--ds-border)',
                  background: 'var(--ds-bg)',
                  color: 'var(--ds-text)',
                }}
              />
              <span
                aria-hidden="true"
                className="h-5 w-5 rounded-full border"
                style={{ background: isValidHex(value) ? value : 'transparent', borderColor: 'var(--ds-border)' }}
              />
            </label>
            {invalid && (
              <span id={errorId} role="alert" className="text-xs" style={{ color: 'var(--ds-error)' }}>
                Use a hex color like #3b6af5
              </span>
            )}
          </div>
        );
      })}
      <button
        type="button"
        onClick={reset}
        className="ml-auto flex cursor-pointer items-center gap-1 rounded border px-3 py-1.5 text-sm transition-[scale,border-color] hover:border-[var(--ds-border-strong)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-primary-500)] focus-visible:ring-offset-2"
        style={{ borderColor: 'var(--ds-border)', color: 'var(--ds-text-secondary)' }}
      >
        <RotateCcw className="h-3.5 w-3.5" /> Reset
      </button>
    </div>
  );
}
