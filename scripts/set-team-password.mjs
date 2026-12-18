// Sets the team password for /employee. Only a scrambled (hashed) copy is saved, never the password itself.
// Usage: npm run team-password -- "the new password"
// Then commit config/team-password.json and push. Changing it logs every device out.
import { scryptSync, randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const pw = (process.argv[2] || '').trim();
if (pw.length < 8) {
  console.error('Please give a password of at least 8 characters: npm run team-password -- "the new password"');
  process.exit(1);
}
const salt = randomBytes(16).toString('base64url');
const hash = scryptSync(pw, salt, 32).toString('base64url');
writeFileSync(new URL('../config/team-password.json', import.meta.url), JSON.stringify({ algorithm: 'scrypt', salt, hash }, null, 2) + '\n');
console.log('Saved config/team-password.json. Commit and push it to change the password on the live site.');
