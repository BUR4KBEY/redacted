import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/index.test.ts'],
    testTimeout: 30000,
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      // Same files Jest wrote, so Codecov keeps finding coverage/lcov.info.
      reporter: ['text', 'clover', 'json', 'lcov']
    }
  }
});
