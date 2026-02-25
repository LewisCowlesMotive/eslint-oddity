import globals from 'globals';
import pluginJs from '@eslint/js';
import { fixupConfigRules } from '@eslint/compat';
import tseslint from 'typescript-eslint';
import pluginReactConfig from 'eslint-plugin-react/configs/recommended.js';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactCompiler from 'eslint-plugin-react-compiler'

export default [
  {
    ignores: ['node_modules', 'gen', 'dist'],
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  // @ts-expect-error eslint-plugin-react config typing is incompatible with @eslint/compat fixup signature.
  ...fixupConfigRules(pluginReactConfig),
  prettierConfig,
  {
    files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooksPlugin,
      prettier: prettierPlugin,
      'react-compiler': reactCompiler
    },
    rules: {
      'react/prop-types': 'off',
      'react/display-name': 'off',
      'react/react-in-jsx-scope': 'off',
      'no-unsafe-optional-chaining': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'prettier/prettier': [
        'error',
        {
          endOfLine: 'auto',
        },
      ],
      'react-compiler/react-compiler': 'error'
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
];
