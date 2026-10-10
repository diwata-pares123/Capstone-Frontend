import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineStaffRoleSpec } from './helpers/staffRoleSpec.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
defineStaffRoleSpec({
  key: 'frontDesk',
  expectedRole: 'frontdesk',
  authFile: path.join(__dirname, '.auth', 'frontDesk.json'),
  envHint: 'FRONT_DESK_TEST_EMAIL/FRONT_DESK_TEST_PASSWORD',
});
