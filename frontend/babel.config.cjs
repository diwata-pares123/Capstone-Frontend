module.exports = function babelConfig(api) {
  const isTest = api.env('test');
  return {
    presets: [
      ['@babel/preset-env', { targets: { node: 'current' } }],
      ['@babel/preset-react', { runtime: 'automatic' }],
    ],
    // Vite's `import.meta.env` has no CommonJS equivalent, so under Jest
    // (which transpiles to CJS) it throws a SyntaxError on import. Only
    // services/*.js use it, and only for base URLs read once at module
    // load — safe to rewrite to `process.env` for tests only, never for
    // the real Vite build (which handles import.meta.env natively).
    plugins: isTest ? [require.resolve('./tests/babel-plugin-import-meta-env.cjs')] : [],
  };
};
