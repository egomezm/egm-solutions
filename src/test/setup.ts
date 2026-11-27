import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
      onchange: null,
    }) as MediaQueryList;
}

// jsdom has no canvas; NeuralCanvas bails out when no 2D context is available.
HTMLCanvasElement.prototype.getContext = (() =>
  null) as unknown as typeof HTMLCanvasElement.prototype.getContext;

// Serve the static JSON content from public/data, as the built site does.
vi.stubGlobal('fetch', async (url: string) => {
  const file = String(url).split('/').pop() ?? '';
  try {
    const body = readFileSync(`public/data/${file}`, 'utf8');
    return new Response(body, { status: 200 });
  } catch {
    return new Response('', { status: 404 });
  }
});
