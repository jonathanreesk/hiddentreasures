// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { readdirSync } from 'node:fs';

// The team page (/employee) is rendered on each visit, behind a password, so its server function
// needs the content files and the staff-only documents bundled with it.
const filesIn = (dir) => readdirSync(dir, { withFileTypes: true }).filter((f) => f.isFile()).map((f) => `./${dir}/${f.name}`);

// Pages are pre-rendered (static) for speed. Only the editor (/keystatic),
// the API route (/api/edit for staff Quick edits) and the team page (/employee) run on Vercel as server functions.
export default defineConfig({
  site: 'https://hiddentreasuresmn.org',
  output: 'static',
  adapter: vercel({ includeFiles: [...filesIn('content'), ...filesIn('staff-files')] }),
  integrations: [react(), keystatic()],
  // Old Squarespace addresses, so existing links, QR codes and bookmarks keep working
  redirects: {
    '/admin': '/edit',
    '/staff': '/edit',
    '/now': '/edit',
    '/work': '/work-with-us',
    '/volunteer': '/work-with-us#volunteer',
    '/pickup': '/donate#pickup',
    '/pickups': '/donate#pickup',
    '/sales': '/news',
    '/events': '/news',
    '/about': '/our-story',
    '/search': '/',
    '/home': '/',
    '/trove': '/news',
    '/email': '/#newsletter',
    '/employees': '/employee',
    '/team': '/employee',
    // Staff documents linked from the old employee page (they now need the team password)
    '/s/Copy-of-Dress-Code-21126.pdf': '/employee/files/dress-code-2026-02-11.pdf',
    '/s/HT-Employee-Purchasing-Policy-akb5.pdf': '/employee/files/employee-purchasing-policy-2025.pdf',
    '/s/Donation-Receipt-2025.pdf': '/employee/files/donation-receipt-2025.pdf',
    '/s/2024-Tag-Color-Rotation-Calendar.pdf': '/employee/files/tag-color-rotation-calendar-2024.pdf',
    '/s/HT-Christmas-Tree-Tags.pdf': '/employee/files/christmas-tree-tags.pdf',
    '/s/Christmas-Box-Label.pdf': '/employee/files/box-label-christmas.pdf',
    '/s/FW-Box-Label.pdf': '/employee/files/box-label-fall-winter.pdf',
    '/s/SS-Box-Label.pdf': '/employee/files/box-label-spring-summer.pdf',
    '/s/Holiday-Box-Label.pdf': '/employee/files/box-label-holidays.pdf',
  },
});
