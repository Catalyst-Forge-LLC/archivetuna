import { defineFilepressConfig } from 'getfilepress';
export default defineFilepressConfig({
  title: 'ArchiveTuna',
  description: 'Digital archaeology for the things you made, collected, and forgot. Survey old folders, understand what survives, and find work worth revisiting.',
  tagline: 'Bring your digital past forward.',
  url: 'https://archivetuna.dev',
  author: 'Catalyst Forge LLC',
  logo: null,
  ogImage: '/og.png',
  homePage: 'home',
  nav: [
    { label: 'Docs', href: '/docs/' },
    { label: 'Example report', href: '/docs/example' },
    { label: 'GitHub', href: 'https://github.com/Catalyst-Forge-LLC/archivetuna', icon: 'github' },
  ],
  footerLinks: [
    { label: 'See the rest of the Catalyst Forge shelf.', href: 'https://catalystforge.com/tools/' },
    { label: 'See the rest of the Catalyst Forge shelf.', href: 'https://catalystforge.com/tools/' },
    { label: 'npm', href: 'https://www.npmjs.com/package/archivetuna' },
    { label: 'MediaTuna', href: 'https://mediatuna.dev' },
  ],
  topics: [],
  paths: [{ url: '/docs', dir: 'docs/dist' }],
});
