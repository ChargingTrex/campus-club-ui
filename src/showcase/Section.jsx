import React from 'react';

export function Section({ id, title, description, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
      <h2 className="font-semibold" style={{ fontFamily: 'var(--ds-font-heading)', fontSize: 'var(--ds-font-size-3xl)', color: 'var(--ds-text)', textWrap: 'balance' }}>
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-3xl" style={{ color: 'var(--ds-text-secondary)', textWrap: 'pretty' }}>
          {description}
        </p>
      )}
      <div className="mt-8">{children}</div>
    </section>
  );
}
