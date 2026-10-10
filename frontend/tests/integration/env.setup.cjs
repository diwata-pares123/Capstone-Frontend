// Populates process.env from frontend/.env so services/*.js's
// import.meta.env.VITE_API_BASE_URL (rewritten to process.env.VITE_API_BASE_URL
// for tests — see babel-plugin-import-meta-env.cjs) resolves to the real
// Gateway URL. No dotenv dependency — .env's KEY=value format is simple
// enough to read directly, and dotenv isn't an actual devDependency here.
const fs = require('node:fs');
const path = require('node:path');

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(__dirname, '..', '..', '.env'));
// Stable staff test credentials (Business Owner/Manager/Front Desk/
// Attendant), gitignored, not part of the real app's .env.
loadEnvFile(path.join(__dirname, '..', '..', '.env.test'));
