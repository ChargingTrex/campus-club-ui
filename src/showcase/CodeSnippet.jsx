import React from 'react';

export function CodeSnippet({ code }) {
  return (
    <pre
      className="overflow-x-auto rounded-md border p-3 text-xs leading-relaxed"
      style={{ borderColor: 'var(--ds-border)', background: 'var(--ds-bg-secondary)', color: 'var(--ds-text)', fontFamily: 'var(--ds-font-mono)' }}
    >
      <code>{code}</code>
    </pre>
  );
}
