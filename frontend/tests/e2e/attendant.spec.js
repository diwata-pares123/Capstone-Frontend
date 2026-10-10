import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineStaffRoleSpec } from './helpers/staffRoleSpec.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
defineStaffRoleSpec({
  key: 'attendant',
  expectedRole: 'grommer_attendant',
  authFile: path.join(__dirname, '.auth', 'attendant.json'),
  envHint: 'ATTENDANT_TEST_EMAIL/ATTENDANT_TEST_PASSWORD',
});
