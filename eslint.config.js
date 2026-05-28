import js from '@eslint/js';
import globals from 'globals';
import reactPlugin from 'eslint-plugin-react';
import {defineConfig, globalIgnores} from 'eslint/config';
import {FlatCompat} from '@eslint/eslintrc';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

const googleCompatConfigs = compat.extends('google').map((config) => {
  const nextConfig = {...config};

  if (nextConfig.rules) {
    nextConfig.rules = {...nextConfig.rules};
    delete nextConfig.rules['valid-jsdoc'];
    delete nextConfig.rules['require-jsdoc'];
  }

  return nextConfig;
});

export default defineConfig([
  globalIgnores(['dist']),
  ...googleCompatConfigs,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: {jsx: true},
      },
    },
    plugins: {
      react: reactPlugin,
    },
    rules: {
      'react/jsx-uses-vars': 'error',
    },
  },
]);
