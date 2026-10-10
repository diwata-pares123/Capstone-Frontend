import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineStaffRoleSpec } from './helpers/staffRoleSpec.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
defineStaffRoleSpec({
  key: 'businessOwner',
  expectedRole: 'bussowner',
  authFile: path.join(__dirname, '.auth', 'businessOwner.json'),
  envHint: 'BUSINESS_OWNER_TEST_EMAIL/BUSINESS_OWNER_TEST_PASSWORD',
});
