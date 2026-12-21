/**
 * The vitest environment must behave like the app: the storage shim follows
 * the Storage contract, and the test config carries vite.config.ts's
 * compile-time `define` replacements and aliases instead of a hand copy.
 */

import { describe, it, expect } from 'vitest';
import vitestConfig from '../vitest.config';
import viteConfig from '../vite.config';

describe('localStorage shim (tests/setup/globals.ts)', () => {
  it('returns null for absent keys instead of Object.prototype members', () => {
    expect(localStorage.getItem('toString')).toBeNull();
    expect(localStorage.getItem('constructor')).toBeNull();
    expect(localStorage.getItem('hasOwnProperty')).toBeNull();
    expect(localStorage.length).toBe(0);
    localStorage.setItem('toString', 'x');
    expect(localStorage.getItem('toString')).toBe('x');
    expect(localStorage.length).toBe(1);
    localStorage.removeItem('toString');
    expect(localStorage.getItem('toString')).toBeNull();
  });

  it('does not let a data key shadow its own methods', () => {
    localStorage.setItem('getItem', 'x');
    localStorage.setItem('length', 'x');
    expect(typeof localStorage.getItem).toBe('function');
    expect(localStorage.getItem('getItem')).toBeNull();
    expect(localStorage.length).toBe(0);
    expect(localStorage.key(0)).toBeNull();
  });
});

describe('vitest config layers on vite.config.ts', () => {
  it('carries the same define replacements and resolve aliases as the app build', () => {
    const app = viteConfig({ command: 'serve', mode: 'test' });
    expect(vitestConfig.define).toEqual(app.define);
    expect(vitestConfig.resolve?.alias).toEqual(app.resolve?.alias);
    expect(Object.keys(vitestConfig.define ?? {})).toEqual(expect.arrayContaining(['process.env.GEMINI_API_KEY', 'process.env.SUPABASE_URL']));
  });
});
