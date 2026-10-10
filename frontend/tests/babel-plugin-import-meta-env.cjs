// Rewrites `import.meta.env.FOO` -> `process.env.FOO` so services/*.js
// (written for Vite) can be imported unmodified under Jest's CJS transform.
// Test-only (see babel.config.cjs) — never applied to the real Vite build.
module.exports = function importMetaEnvPlugin({ types: t }) {
  return {
    visitor: {
      MemberExpression(path) {
        const { object, property } = path.node
        if (
          t.isMemberExpression(object) &&
          t.isMetaProperty(object.object) &&
          object.object.meta.name === 'import' &&
          object.object.property.name === 'meta' &&
          object.property.name === 'env'
        ) {
          path.replaceWith(
            t.memberExpression(
              t.memberExpression(t.identifier('process'), t.identifier('env')),
              property,
              path.node.computed
            )
          )
        }
      },
    },
  }
}
