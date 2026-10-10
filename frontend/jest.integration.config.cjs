// Phase 0/1 integration suite (see the Pawsitive Test Architecture artifact).
// Separate from jest.config.cjs on purpose: this tier calls the real
// services/*.js against the real running Gateway (no jsdom, no mocks), so it
// needs Node's own fetch and a longer timeout than component tests.
module.exports = {
  testEnvironment: 'node',
  testMatch: ['<rootDir>/tests/integration/**/*.test.cjs'],
  transform: {
    '^.+\\.jsx?$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/'],
  globalSetup: '<rootDir>/tests/integration/global-setup.cjs',
  setupFiles: ['<rootDir>/tests/integration/env.setup.cjs'],
  setupFilesAfterEnv: ['<rootDir>/tests/integration/retry.setup.cjs'],
  testTimeout: 15000,
};
