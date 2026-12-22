import '@testing-library/jest-dom/vitest';

if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string): MediaQueryList => {
      const listeners = new Set<(e: MediaQueryListEvent) => void>();
      return {
        matches: false,
        media: query,
        onchange: null,
        addListener: (listener: (e: MediaQueryListEvent) => void) => listeners.add(listener),
        removeListener: (listener: (e: MediaQueryListEvent) => void) => listeners.delete(listener),
        addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
          if (typeof listener === 'function') {
            listeners.add(listener as (e: MediaQueryListEvent) => void);
          }
        },
        removeEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
          if (typeof listener === 'function') {
            listeners.delete(listener as (e: MediaQueryListEvent) => void);
          }
        },
        dispatchEvent: () => false,
      } as MediaQueryList;
    },
  });
}
