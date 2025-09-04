/**
 * ESLint Configuration for YouthConnect Uganda
 * This is the single source of truth for code quality rules.
 */
module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    // Relaxed rule: Warn about unused variables instead of causing an error.
    'no-unused-vars': 'warn',
    // Disabled rule: Not needed for Vite/React projects.
    'react/react-in-jsx-scope': 'off',
    // Disabled rule: We can add prop-types later; not critical for a hackathon.
    'react/prop-types': 'off',
    // Required rule for Vite's Fast Refresh feature.
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
};