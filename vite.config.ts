import { oxfmt } from '@siberiacancode/oxfmt';
import { vitest } from '@siberiacancode/vitest';
import dts from 'unplugin-dts/vite';
import { defineConfig } from 'vite-plus';

import packageJson from './package.json' with { type: 'json' };

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const dependencies = [
  ...Object.keys(packageJson.dependencies ?? {}),
  ...Object.keys(packageJson.peerDependencies ?? {})
];

const external = dependencies.flatMap((dependency) => [
  dependency,
  new RegExp(`^${escapeRegExp(dependency)}/`)
]);

const assetFileNames = (assetInfo: { names: string[] }) => {
  // ✅ important:
  // flatten all css files into one "styles" dir and strip '.module' from names
  // because otherwise app bundlers will treat these files as real CSS modules
  // and do another hashing
  const assetName = assetInfo.names[0].split('/').pop();

  return assetName?.endsWith('.css')
    ? `styles/${assetName.replace('.module', '')}`
    : 'assets/[name][extname]';
};

export default defineConfig({
  check: { fmt: false },
  fmt: {
    ...oxfmt,
    ignorePatterns: ['**/dist', '**/node_modules', 'storybook-static', 'reports', 'pnpm-lock.yaml']
  },
  test: {
    ...vitest,
    typecheck: {
      checker: 'tsrs',
      ignoreSourceErrors: true
    },
    setupFiles: './tests/setupTests.ts',
    coverage: {
      enabled: true,
      provider: 'v8',
      reporter: ['text'],
      exclude: ['**/*.module.css', 'tests/**']
    }
  },
  base: './',
  publicDir: false,
  plugins: [
    dts({
      aliasesExclude: external,
      tsconfigPath: './tsconfig.json',
      entryRoot: 'src',
      include: ['src'],
      outDirs: 'dist/types',
      exclude: ['src/**/*.test.*', 'src/**/*.stories.*']
    })
  ],

  build: {
    target: 'es2020',
    emptyOutDir: true,
    sourcemap: true,
    cssCodeSplit: true,

    lib: {
      entry: {
        index: 'src/index.ts',
        'icons/index': 'src/icons/index.ts',
        'theme/index': 'src/theme/index.ts'
      }
    },

    rolldownOptions: {
      external,
      output: [
        {
          format: 'es',
          dir: 'dist',
          preserveModules: true,
          preserveModulesRoot: 'src',
          entryFileNames: 'esm/[name].mjs',
          chunkFileNames: 'esm/[name].mjs',
          assetFileNames
        },
        {
          format: 'cjs',
          dir: 'dist',
          preserveModules: true,
          preserveModulesRoot: 'src',
          entryFileNames: 'cjs/[name].cjs',
          chunkFileNames: 'cjs/[name].cjs',
          assetFileNames
        }
      ]
    }
  },

  css: {
    modules: {
      generateScopedName: '[hash:base64:8]'
    }
  }
});
