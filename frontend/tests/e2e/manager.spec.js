import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineStaffRoleSpec } from './helpers/staffRoleSpec.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
defineStaffRoleSpec({
  key: 'manager',
  expectedRole: 'manager',
  authFile: path.join(__dirname, '.auth', 'manager.json'),
  envHint: 'MANAGER_TEST_EMAIL/MANAGER_TEST_PASSWORD',
});
