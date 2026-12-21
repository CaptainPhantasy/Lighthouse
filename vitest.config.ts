import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

/**
 * Vitest config layers on the existing vite.config.ts: the same `define`
 * env replacements (process.env.GEMINI_API_KEY, SUPABASE_* ...) and the same
 * aliases, so tests resolve paths and compile-time values exactly as the
 * running app does instead of re-declaring a hand copy that can drift. Adds a
 * zero-dependency browser-global setup so storage/secureScrub/offlineQueue
 * unit tests can run in the node environment without jsdom.
 */
const appConfig = viteConfig({ command: 'serve', mode: 'test' });

export default mergeConfig(
  appConfig,
  defineConfig({
    test: {
      environment: 'node',
      setupFiles: ['./tests/setup/globals.ts'],
      include: ['tests/**/*.test.ts'],
      exclude: ['tests/e2e-gemini.test.ts', 'tests/run-e2e-tests.ts', 'node_modules', 'dist'],
    },
  }),
);
