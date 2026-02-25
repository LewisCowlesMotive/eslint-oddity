import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig, ViteUserConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react(), tsconfigPaths()] as ViteUserConfig['plugins'],
  build: {
    sourcemap: true,
  },
  test: {
    include: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[tj]s?(x)'],
    globals: true,
    environment: 'jsdom',

    // --- reporters ---
    reporters: ['junit', 'verbose'],
    outputFile: {
      junit: './test-results/junit-report.xml', // moved to subfolder for clarity
    },

    // --- coverage setup for Azure DevOps ---
    coverage: {
      provider: 'v8', // Use V8 native coverage
      reporter: ['text', 'lcov', 'cobertura'], // XML + LCOV for Azure DevOps
      reportsDirectory: './coverage', // folder for all coverage reports
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'node_modules/',
        'tests/',
        '**/*.d.ts',
        '**/*.stories.*',
        '**/storybook-static/**',
        '**/.storybook/**',
        '**/node_modules/**',
        '**/dist/**',
        '**/coverage/**',
        '**/virtual:*/**',
        '**/s.src.*/**',
      ],
    },

    setupFiles: ['./tests/setup.ts'],
  },
});
