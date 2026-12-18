import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { TEAM_COOKIE, validSession, teamPasswordSet } from '../../../lib/edit-session';

// Staff-only documents (the /staff-files folder). Only someone logged in to /employee can open them.
export const prerender = false;

const types: Record<string, string> = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };

export const GET: APIRoute = async ({ params, cookies, redirect }) => {
  const name = params.name || '';
  // Plain file names only: no folders, no tricks
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name) || name.includes('..')) return new Response('Not found', { status: 404 });
  if (!teamPasswordSet() || !validSession(cookies.get(TEAM_COOKIE)?.value, 'team')) {
    return redirect(`/employee?next=${encodeURIComponent(`/employee/files/${name}`)}`, 303);
  }
  try {
    const data = await readFile(join(process.cwd(), 'staff-files', name));
    const ext = name.split('.').pop()!.toLowerCase();
    return new Response(data, {
      headers: {
        'content-type': types[ext] || 'application/octet-stream',
        'content-disposition': `inline; filename="${name}"`,
        'cache-control': 'private, no-store',
        'x-robots-tag': 'noindex, nofollow',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
};
