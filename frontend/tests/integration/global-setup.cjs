// Runs once before the whole Phase 1 integration suite (Jest globalSetup --
// a separate process, plain CommonJS, no babel transform needed since it
// never imports services/*.js — only fetches the real Gateway directly).
// Creates two real, disposable Pet Owner accounts via the real signup
// endpoint (never manufactured rows) and writes their tokens to an OS-temp
// file, so every spec file's beforeAll reuses them instead of hitting the
// rate-limited /auth/login again per file (same pattern as
// Capstone-Backend/tests/integration/global-setup.js).
//
// Staff roles (Business Owner/Front Desk/Attendant/Manager) can no longer be
// self-signed-up — signup.dto.ts now hardcodes role_id: 4 server-side as a
// security fix (confirmed live: POSTing role_id:1 to /auth/signup still
// returns role_id:4). Creating a staff account needs an existing Business
// Owner/Manager token to call POST /auth/accounts, which this suite doesn't
// have. If ATTENDANT_TEST_EMAIL/ATTENDANT_TEST_PASSWORD env vars are set
// (an existing real Attendant/Groomer login), they're verified here and
// included in the shared file; otherwise the role-3 booking test skips
// itself with a clear reason instead of failing.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// globalSetup runs in its own separate process, before any test file's
// `setupFiles` (env.setup.cjs) ever runs -- so it has to load the stable
// staff credentials itself, not rely on that file having already done it.
function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadEnvFile(path.join(__dirname, '..', '..', '.env.test'));

const BASE_URL = 'http://localhost:3000/api';
const SHARED_ACCOUNTS_FILE = path.join(os.tmpdir(), 'capstone-fe-integration-accounts.json');

let counter = 0;
function uniqueSuffix() {
  counter += 1;
  return `${Date.now()}-${counter}`;
}

async function createPetOwner(prefix) {
  const email = `fe-it-${prefix}-${uniqueSuffix()}@mailinator.com`;
  const password = 'TestPass123!';

  const signupRes = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name: `FE Integration ${prefix}` }),
  }).then((r) => r.json());
  if (!signupRes?.success) {
    throw new Error(`Global setup: failed to create ${prefix}: ${JSON.stringify(signupRes)}`);
  }

  const loginRes = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json());
  const accessToken = loginRes?.data?.access_token;
  const userId = loginRes?.data?.user?.user_id;
  if (!accessToken || !userId) {
    throw new Error(`Global setup: failed to log in ${prefix}: ${JSON.stringify(loginRes)}`);
  }
  return { email, password, userId, accessToken };
}

async function verifyStaffAccount(email, password, label) {
  const loginRes = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json());
  const accessToken = loginRes?.data?.access_token;
  const userId = loginRes?.data?.user?.user_id;
  const roleId = loginRes?.data?.user?.role_id;
  if (!accessToken || !userId) {
    console.warn(`[integration setup] ${label} credentials did not log in -- role-gated tests needing it will be skipped.`);
    return null;
  }
  return { email, password, userId, accessToken, roleId };
}

// Phase 2 needs every other staff role too (accounts/inventory/dashboard are
// Business Owner only, facility care tasks are Attendant/Groomer, POS is
// Front Desk, etc.) -- same self-signup restriction applies to all of them,
// so each is optional and only verified when its env vars are present.
const STAFF_ROLES = [
  ['businessOwner', 'BUSINESS_OWNER_TEST_EMAIL', 'BUSINESS_OWNER_TEST_PASSWORD', 'Business Owner'],
  ['manager', 'MANAGER_TEST_EMAIL', 'MANAGER_TEST_PASSWORD', 'Manager'],
  ['frontDesk', 'FRONT_DESK_TEST_EMAIL', 'FRONT_DESK_TEST_PASSWORD', 'Front Desk'],
  ['attendant', 'ATTENDANT_TEST_EMAIL', 'ATTENDANT_TEST_PASSWORD', 'Attendant/Groomer'],
];

module.exports = async function globalSetup() {
  const petOwnerA = await createPetOwner('owner-a');
  const petOwnerB = await createPetOwner('owner-b');

  const staff = {};
  for (const [key, emailVar, passwordVar, label] of STAFF_ROLES) {
    if (process.env[emailVar] && process.env[passwordVar]) {
      staff[key] = await verifyStaffAccount(process.env[emailVar], process.env[passwordVar], label);
    } else {
      staff[key] = null;
    }
  }

  fs.writeFileSync(SHARED_ACCOUNTS_FILE, JSON.stringify({ petOwnerA, petOwnerB, ...staff }), 'utf-8');
};

module.exports.SHARED_ACCOUNTS_FILE = SHARED_ACCOUNTS_FILE;
