import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig, globalIgnores } from 'eslint/config'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  globalIgnores([
    'vendor/**',
    'public/build/**',
  ]),
  { files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'], plugins: { js }, extends: ['js/recommended'], languageOptions: { globals: globals.browser } },
  tseslint.configs.recommended,
  // TypeScript already checks for undefined names
  {
    files: ['**/*.{ts,vue}'],
    rules: {
      'no-undef': 'off',
    },
  },
  { files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'], extends: [pluginVue.configs['flat/essential']] },
  { files: ['**/*.vue'], languageOptions: { parserOptions: { parser: tseslint.parser } } },

  // My custom configs here
  {
    plugins: {
      '@stylistic': stylistic
    },
    rules: {
      // miscellaneous rules
      'curly': ['error', 'multi-line'],
      'require-await': 'error',

      // disallow the .ts extension in import/export statements
      'no-restricted-imports': ['error', {
        patterns: [{
          group: ['*.ts'],
          message: 'Omit the .ts extension',
        }],
      }],

      // stylistic rules https://eslint.style/rules
      '@stylistic/indent': ['error', 2, {
        'SwitchCase': 1, // one indent deeper, 1 indent = 2 spaces
      }],
      '@stylistic/quotes': ['error', 'single', {
        'avoidEscape': true,
        'allowTemplateLiterals': 'always',
      }],
      '@stylistic/semi': ['error', 'never'],
      '@stylistic/quote-props': ['error', 'consistent'],
      '@stylistic/list-style': ['error', {
        'singleLine': { 'spacing': 'always' },
        'overrides': {
          '[]': {
            'singleLine': { 'spacing': 'never' },
          },
          '()': 'off',
          '<>': 'off',
        },
      }],
      '@stylistic/comma-dangle': ['error', 'only-multiline'],
      '@stylistic/eol-last': ['error', 'always'],
      '@stylistic/member-delimiter-style': ['error', {
        'multiline': {
          'delimiter': 'none',
        },
        'singleline': {
          'delimiter': 'comma',
        },
      }],
      '@stylistic/space-before-function-paren': ['error', {
        'anonymous': 'always',
        'named': 'never',
        'asyncArrow': 'always',
        'catch': 'always',
      }],

      // typescript rules https://typescript-eslint.io/rules/
      '@typescript-eslint/unified-signatures': 'off',
      '@typescript-eslint/consistent-type-imports': ['error', {
        prefer: 'type-imports',
        fixStyle: 'separate-type-imports',
      }],

      // vue rules https://eslint.vuejs.org/rules/
      'vue/no-v-html': 'off',
      'vue/no-spaces-around-equal-signs-in-attribute': ['error'],
      'vue/html-quotes': ['error', 'double'],
      'vue/html-closing-bracket-spacing': ['error'],
      'vue/html-closing-bracket-newline': ['error'],
      'vue/first-attribute-linebreak': ['error'],
      'vue/max-attributes-per-line': ['error', {
        'singleline': {
          'max': 5
        },
        'multiline': {
          'max': 1
        }
      }],
      'vue/mustache-interpolation-spacing': ['error'],
      'vue/no-empty-component-block': ['error'],
      'vue/component-name-in-template-casing': ['error', 'PascalCase', {
        registeredComponentsOnly: false,
      }],
      'vue/require-default-prop': 'off',
      'vue/multi-word-component-names': 'off',
    },
  },
  // Vite's native config loader requires explicit extensions for relative imports.
  {
    files: ['vite.config.{js,ts}'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [{
          regex: '^[.][.]?/(?!.*[.][jt]s$)',
          message: 'Include the .ts or .js extension',
        }],
      }],
    },
  },
])
