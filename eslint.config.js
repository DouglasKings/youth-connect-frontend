/**
 * ESLint Configuration for Youth Connect Uganda Frontend
 *
 * This configuration provides comprehensive linting for a React + Vite project
 * with relaxed rules to prevent aggressive auto-deletion of code during development.
 *
 * Key Features:
 * - Modern JavaScript/React linting rules
 * - React Hooks best practices enforcement
 * - Vite-specific optimizations
 * - Development-friendly console logging
 * - Flexible unused variable handling
 * - Environment-aware rule strictness
 *
 * @author Youth Connect Uganda Team
 * @see https://eslint.org/docs/latest/
 */

import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
  // Global ignores - files and folders to skip during linting
  {
    ignores: [
      // Build outputs
      "dist",
      "build",
      ".next",

      // Dependencies
      "node_modules",

      // Minified files
      "*.min.js",
      "*.min.css",

      // Static assets
      "public",
      "assets",

      // Environment and config
      ".env*",
      "*.local",

      // Testing and coverage
      "coverage",
      ".nyc_output",

      // IDE and OS files
      ".vscode",
      ".idea",
      ".DS_Store",
      "Thumbs.db",

      // Temporary files
      "*.tmp",
      "*.temp",
      ".cache",
    ],
  },

  // Main configuration for JavaScript and JSX files
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        ...globals.browser,
        ...globals.es2020,
      },
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: {
          jsx: true,
          impliedStrict: true,
        },
        sourceType: "module",
      },
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      // CORE JAVASCRIPT RULES
      ...js.configs.recommended.rules,

      // REACT HOOKS RULES
      ...reactHooks.configs.recommended.rules,

      // REACT REFRESH RULES (for Vite HMR)
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      // VARIABLE AND IMPORT RULES (RELAXED TO PREVENT DELETION)

      // Allow unused variables with specific patterns
      "no-unused-vars": [
        "warn", // Use 'warn' instead of 'error' to prevent aggressive deletion
        {
          // UPDATED: This pattern correctly ignores PascalCase components
          varsIgnorePattern: "^(_|[A-Z][a-zA-Z0-9]+$)",

          // Function arguments starting with _ are allowed to be unused
          argsIgnorePattern: "^_",

          // Allow unused variables in object destructuring
          ignoreRestSiblings: true,

          // Allow unused variables in array destructuring
          destructuredArrayIgnorePattern: "^_",

          // Allow unused caught errors
          caughtErrors: "none",
        },
      ],

      // CONSOLE AND DEBUGGING RULES (ENVIRONMENT-AWARE)

      // Allow console statements in development, warn in production
      "no-console": process.env.NODE_ENV === "production" ? "error" : "off",

      // Allow debugger statements in development
      "no-debugger": process.env.NODE_ENV === "production" ? "error" : "warn",

      // GENERAL CODE QUALITY RULES (LENIENT)

      // Warn about unreachable code instead of erroring
      "no-unreachable": "warn",

      // Allow empty functions (useful during development)
      "no-empty-function": "warn",

      // Allow empty catch blocks with comment
      "no-empty": ["warn", { allowEmptyCatch: true }],

      // CODE STYLE RULES (CONSISTENT BUT NOT STRICT)

      // Enforce const for variables that are never reassigned
      "prefer-const": [
        "warn",
        {
          destructuring: "any",
          ignoreReadBeforeAssign: false,
        },
      ],

      // Prohibit var declarations (use let/const)
      "no-var": "error",

      // Allow == and != (sometimes useful)
      eqeqeq: ["warn", "smart"],

      // REACT-SPECIFIC RULES

      // More flexible about missing dependencies in useEffect
      "react-hooks/exhaustive-deps": "warn",

      // Ensure hooks are called in correct order
      "react-hooks/rules-of-hooks": "error",

      // IMPORT/EXPORT RULES

      // Warn about unused imports instead of erroring
      "no-unused-expressions": "warn",

      // Allow dynamic imports
      "no-undef": "error", // Keep this strict to catch typos
    },
  },

  // Configuration for Node.js config files (more relaxed)
  {
    files: [
      "*.config.{js,mjs,cjs}",
      "vite.config.js",
      "tailwind.config.js",
      "postcss.config.js",
      "eslint.config.js",
    ],
    languageOptions: {
      globals: {
        ...globals.node,
        process: true,
      },
    },
    rules: {
      // Config files often have unused imports/variables
      "no-unused-vars": "off",
      "no-console": "off", // Allow console in config files
    },
  },

  // Configuration for test files (when added)
  {
    files: [
      "**/*.test.{js,jsx}",
      "**/*.spec.{js,jsx}",
      "**/__tests__/**/*.{js,jsx}",
    ],
    languageOptions: {
      globals: {
        ...globals.jest,
        describe: true,
        test: true,
        expect: true,
        beforeEach: true,
        afterEach: true,
        beforeAll: true,
        afterAll: true,
      },
    },
    rules: {
      // Tests often have unused variables and console statements
      "no-unused-vars": "warn",
      "no-console": "off",
    },
  },

  // Future TypeScript configuration (when migrating to TS)
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      // TypeScript handles unused variables better than ESLint
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          varsIgnorePattern: "^(_|[A-Z_])",
          argsIgnorePattern: "^_",
        },
      ],
    },
  },
];

/**
 * Configuration Notes:
 *
 * 1. PREVENTING FILE DELETION:
 *    - Most rules use 'warn' instead of 'error'
 *    - Unused variables are allowed if they match specific patterns
 *    - Console statements are allowed in development
 *
 * 2. PATTERN EXPLANATIONS:
 *    - '^_' allows variables like _unused, _props, _event
 *    - '^[A-Z][a-zA-Z0-9]+$' allows PascalCase component names.
 *
 * 3. ENVIRONMENT AWARENESS:
 *    - Rules change based on NODE_ENV (development vs production)
 *    - More strict in production builds
 *
 * 4. FILE-SPECIFIC CONFIGS:
 *    - Config files have relaxed rules
 *    - Test files allow console statements and unused vars
 *    - TypeScript files defer to TS compiler for unused variable checking
 *
 * 5. IF STILL EXPERIENCING DELETIONS:
 *    - Check VS Code extensions (Auto Import, Organize Imports, etc.)
 *    - Look for .husky/ git hooks
 *    - Check package.json scripts for lint-staged or similar
 *    - Temporarily disable "editor.codeActionsOnSave" in VS Code
 */
