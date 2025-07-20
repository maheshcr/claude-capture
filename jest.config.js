module.exports = {
  // TypeScript and Jest setup
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/lib', '<rootDir>/bin'],

  // Test file patterns
  testMatch: [
    '**/__tests__/**/*.+(ts|tsx|js)',
    '**/*.(test|spec).+(ts|tsx|js)',
  ],

  // TypeScript transformation
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },

  // Module resolution
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/lib/$1',
    '^@bin/(.*)$': '<rootDir>/bin/$1',
    '^@templates/(.*)$': '<rootDir>/templates/$1',
  },

  // Coverage configuration
  collectCoverage: false,
  collectCoverageFrom: [
    'lib/**/*.{ts,js}',
    'bin/**/*.{ts,js}',
    '!**/*.d.ts',
    '!**/*.test.{ts,js}',
    '!**/*.spec.{ts,js}',
    '!**/node_modules/**',
    '!**/coverage/**',
    '!**/dist/**',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },

  // Setup and teardown
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  // Test timeouts
  testTimeout: 10000,

  // Clear mocks between tests
  clearMocks: true,
  restoreMocks: true,

  // Verbose output
  verbose: true,

  // Error handling
  errorOnDeprecated: true,

  // TypeScript configuration
  globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.test.json',
      isolatedModules: true,
    },
  },
};
