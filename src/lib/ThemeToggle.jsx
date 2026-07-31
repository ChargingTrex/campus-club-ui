// src/lib/ThemeToggle.jsx
//
// A 3-state light -> auto -> dark toggle with animated cloud/star
// iconography — light shows clouds, dark shows stars, auto shows both,
// track and thumb color-shifting between states. Originally prototyped for
// the Sai University wiki, deliberately not shipped there since
// Docusaurus's own built-in toggle already covered the same 3 states
// without the decorative animation. Built for real here since a component
// library showcasing motion work is exactly where this belongs.
//
// Controlled or uncontrolled, same pattern as a native form control:
//   <ThemeToggle defaultValue="auto" onChange={setMode} />        // uncontrolled
//   <ThemeToggle value={mode} onChange={setMode} />                // controlled
//
// By default it also applies the resolved theme to `document.documentElement`
// as `data-theme="light" | "dark"` (resolving "auto" via
// prefers-color-scheme) and persists the raw mode to localStorage — so it
// works standalone with zero extra wiring. Pass `applyToDocument={false}` to
// opt out and handle that yourself (e.g. a scoped wrapper instead of the
// whole document).

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Star, Sun, Moon } from 'lucide-react';

const ORDER = ['light', 'auto', 'dark'];
const STORAGE_KEY_DEFAULT = 'club-ui-theme';

function resolveSystemPrefersDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function resolveActual(mode, systemPrefersDark) {
  if (mode === 'auto') return systemPrefersDark ? 'dark' : 'light';
  return mode;
}

export function ThemeToggle({
  value,
  defaultValue = 'auto',
  onChange,
  applyToDocument = true,
  storageKey = STORAGE_KEY_DEFAULT,
  'aria-label': ariaLabel = 'Toggle color theme',
}) {
  const isControlled = value !== undefined;

  const [internalMode, setInternalMode] = useState(() => {
    if (isControlled) return value;
    if (typeof window === 'undefined') return defaultValue;
    return window.localStorage.getItem(storageKey) || defaultValue;
  });

  const mode = isControlled ? value : internalMode;

  const [systemPrefersDark, setSystemPrefersDark] = useState(resolveSystemPrefersDark);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e) => setSystemPrefersDark(e.matches);
    mql.addEventListener('change', listener);
    return () => mql.removeEventListener('change', listener);
  }, []);

  const actual = resolveActual(mode, systemPrefersDark);

  useEffect(() => {
    if (!applyToDocument || typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', actual);
  }, [actual, applyToDocument]);

  useEffect(() => {
    if (isControlled || typeof window === 'undefined') return;
    window.localStorage.setItem(storageKey, internalMode);
  }, [internalMode, isControlled, storageKey]);

  const cycle = useCallback(() => {
    const next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
    if (!isControlled) setInternalMode(next);
    onChange?.(next);
  }, [mode, isControlled, onChange]);

  let trackClass = 'bg-sky-300 border-sky-400';
  let thumbClass = 'bg-amber-300 text-amber-600 shadow-amber-500/30';
  let ThumbIcon = Sun;
  let thumbX = 0;

  if (mode === 'auto') {
    trackClass = 'bg-gradient-to-r from-sky-300 to-slate-800 border-transparent';
    thumbClass = 'bg-gradient-to-br from-amber-200 to-indigo-800 text-slate-100 shadow-indigo-900/50';
    ThumbIcon = actual === 'dark' ? Moon : Sun;
    thumbX = 36;
  } else if (mode === 'dark') {
    trackClass = 'bg-slate-800 border-slate-700';
    thumbClass = 'bg-slate-900 text-amber-200 shadow-slate-950/50';
    ThumbIcon = Moon;
    thumbX = 72;
  }

  return (
    <button
      type="button"
      onClick={cycle}
      className={`relative flex h-10 w-28 shrink-0 items-center overflow-hidden rounded-full border p-1 shadow-inner transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${trackClass}`}
      aria-label={`${ariaLabel} (currently ${mode})`}
      title={`Theme: ${mode}`}
    >
      <AnimatePresence>
        {mode === 'light' && (
          <motion.div
            key="clouds"
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Cloud className="absolute left-10 top-1 h-7 w-7 text-white/95" fill="currentColor" />
            <Cloud className="absolute bottom-1 right-2 h-5 w-5 text-white/80" fill="currentColor" />
          </motion.div>
        )}

        {mode === 'auto' && (
          <motion.div
            key="both"
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <Cloud className="absolute left-2 top-1.5 h-6 w-6 text-white/80" fill="currentColor" />
            <Star className="absolute bottom-1.5 right-2 h-6 w-6 text-yellow-300" fill="currentColor" />
          </motion.div>
        )}

        {mode === 'dark' && (
          <motion.div
            key="stars"
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
          >
            <Star className="absolute left-3 top-1.5 h-3 w-3 text-yellow-200" fill="currentColor" />
            <Star className="absolute left-9 top-2.5 h-2 w-2 text-yellow-100" fill="currentColor" />
            <Star className="absolute left-5 top-6 h-2.5 w-2.5 text-yellow-200" fill="currentColor" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-lg ${thumbClass}`}
        animate={{ x: thumbX }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        <ThumbIcon className="h-4 w-4" fill="currentColor" strokeWidth={0} />
      </motion.div>
    </button>
  );
}
