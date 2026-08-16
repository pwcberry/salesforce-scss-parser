import js from '@eslint/js'

export default [
  js.configs.recommended,
  {
    rules: {
      camelcase: 'off'
    }
  },
  {
    files: ['lib/__tests__/**/*.spec.js'],
    languageOptions: {
      globals: {
        it: 'readonly',
        describe: 'readonly',
        expect: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly'
      }
    }
  }
]
