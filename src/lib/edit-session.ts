import { createHmac, timingSafeEqual, scryptSync } from 'node:crypto';
import team from '../../config/team-password.json';

// Signed login cookies: staff Quick edits (/edit) and the team resources page (/employee).
// Each kind of login signs with its own scope, so one cookie can't be swapped in for the other.
export const env = (k: string) => (import.meta.env[k] as string | undefined) || process.env[k] || '';
export const EDIT_COOKIE = 'ht_edit';
export const TEAM_COOKIE = 'ht_team';
type Scope = 'edit' | 'team';
const base = () => env('EDIT_SECRET') || env('KEYSTATIC_SECRET') || 'ht:' + env('EDIT_PASSWORD');
// Team logins also depend on the team password, so changing it logs every device out
const secret = (scope: Scope) => (scope === 'edit' ? base() : `${base()}:team:${team.hash}`);
const sign = (v: string, scope: Scope) => createHmac('sha256', secret(scope)).update(scope === 'edit' ? v : `${scope}:${v}`).digest('base64url');

export const makeSession = (days: number, scope: Scope = 'edit') => {
  const v = String(Date.now() + days * 86400000);
  return `${v}.${sign(v, scope)}`;
};
export const validSession = (cookie?: string, scope: Scope = 'edit') => {
  if (!cookie) return false;
  const [v, s] = cookie.split('.');
  if (!v || !s) return false;
  const a = Buffer.from(sign(v, scope)), b = Buffer.from(s);
  return a.length === b.length && timingSafeEqual(a, b) && Number(v) > Date.now();
};

/** Compare two secrets in constant time. */
export const sameText = (a: string, b: string) => {
  const ha = createHmac('sha256', 'cmp').update(a).digest(), hb = createHmac('sha256', 'cmp').update(b).digest();
  return timingSafeEqual(ha, hb);
};

/** The team password for /employee lives in config/team-password.json (hashed). Change it with: npm run team-password */
export const teamPasswordSet = () => Boolean(team.salt && team.hash);
export const checkTeamPassword = (pw: string) => {
  if (!teamPasswordSet()) return false;
  const a = scryptSync(pw, team.salt, 32), b = Buffer.from(team.hash, 'base64url');
  return a.length === b.length && timingSafeEqual(a, b);
};
