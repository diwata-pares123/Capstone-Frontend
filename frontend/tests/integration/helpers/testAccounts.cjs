const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const SHARED_ACCOUNTS_FILE = path.join(os.tmpdir(), 'capstone-fe-integration-accounts.json');

function loadSharedAccounts() {
  const raw = fs.readFileSync(SHARED_ACCOUNTS_FILE, 'utf-8');
  return JSON.parse(raw);
}

module.exports = { loadSharedAccounts, SHARED_ACCOUNTS_FILE };
