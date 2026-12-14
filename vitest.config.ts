import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      include: ['packages/*/src/**/*.ts'],
      exclude: ['**/*.test.ts', '**/main.ts', 'packages/server/src/index.ts'],
      reporter: ['text', 'html', 'lcov', 'json-summary'],
    },
  },
});
