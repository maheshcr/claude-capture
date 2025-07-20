// Jest setup file for global test configuration

// Increase timeout for file system operations
jest.setTimeout(10000);

// Mock console methods for cleaner test output
const originalConsole = global.console;

beforeEach(() => {
  // Mock console methods to avoid cluttering test output
  global.console = {
    ...originalConsole,
    log: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
});

afterEach(() => {
  // Restore original console
  global.console = originalConsole;

  // Clear all mocks
  jest.clearAllMocks();
});

// Mock process.exit to prevent tests from actually exiting
const mockExit = jest.fn();
jest.spyOn(process, 'exit').mockImplementation(mockExit);

afterEach(() => {
  mockExit.mockClear();
});

// Global test utilities
global.testUtils = {
  // Helper to wait for promises to resolve
  async waitForPromises() {
    await new Promise(resolve => setImmediate(resolve));
  },

  // Helper to create temporary test directories
  createTempDir: () => {
    const path = require('path');
    const fs = require('fs').promises;
    const os = require('os');

    return fs.mkdtemp(path.join(os.tmpdir(), 'claude-capture-test-'));
  },
};
