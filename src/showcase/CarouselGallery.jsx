import React from 'react';
import { ImageCarousel } from '../lib/ImageCarousel';
import { CoverflowCarousel } from '../lib/CoverflowCarousel';
import { StackCarousel } from '../lib/StackCarousel';
import { DEMO_IMAGES } from './placeholderImages';
import { CodeSnippet } from './CodeSnippet';

const CAROUSELS = [
  { name: 'Fade', Component: ImageCarousel, importName: 'ImageCarousel' },
  { name: 'Coverflow', Component: CoverflowCarousel, importName: 'CoverflowCarousel' },
  { name: 'Stack', Component: StackCarousel, importName: 'StackCarousel' },
];

export function CarouselGallery() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {CAROUSELS.map(({ name, Component, importName }) => (
        <div key={name} className="rounded-lg border p-4" style={{ borderColor: 'var(--ds-border)', background: 'var(--ds-surface)' }}>
          <h3 className="mb-3 text-sm font-semibold" style={{ color: 'var(--ds-text)' }}>{name}</h3>
          <Component images={DEMO_IMAGES} autoplay autoplayInterval={4000} />
          <div className="mt-3">
            <CodeSnippet code={`<${importName} autoplay images={[{src, alt, caption?}, ...]} />`} />
          </div>
        </div>
      ))}
    </div>
  );
}
