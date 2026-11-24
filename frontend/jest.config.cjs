module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.cjs'],
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
  transform: {
    '^.+\\.jsx?$': 'babel-jest',
  },
  // GAP FIX: react-markdown (added for PawBotWidget.jsx's ChatText -- see
  // PawBotWidget.test.jsx) and its whole remark/unified/mdast/micromark
  // dependency chain ship ESM-only, which Jest's default CommonJS
  // transform can't parse ("Unexpected token 'export'") unless these
  // packages are allowed through the same babel transform as our own code.
  transformIgnorePatterns: [
    '/node_modules/(?!(react-markdown|remark-.*|rehype-.*|mdast-util-.*|micromark.*|unist-util-.*|unified|bail|is-plain-obj|trough|vfile.*|decode-named-character-reference|character-entities.*|property-information|hast-util-.*|estree-util-.*|estree-walker|space-separated-tokens|comma-separated-tokens|html-url-attributes|html-void-elements|trim-lines|ccount|escape-string-regexp|markdown-table|zwitch|longest-streak|devlop|web-namespaces|stringify-entities|inline-style-parser|style-to-object|style-to-js|unist-builder)/)',
  ],
};
