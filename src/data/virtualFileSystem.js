import { portfolioData } from './portfolioData';

const { profile, skills, projects, achievements = [] } = portfolioData;
const handle = profile.handle || 'aditya';
const hostname = profile.hostname || 'portfolio-os';
const links = profile.links || {};

export const virtualFileSystem = {
  '/': {
    type: 'dir',
    children: ['home', 'etc'],
  },
  '/etc': {
    type: 'dir',
    children: ['os-release'],
  },
  '/etc/os-release': {
    type: 'file',
    content: [
      `NAME="${profile.name.split(' ')[0]}OS"`,
      'VERSION="2.4.0 (Glassmorphic Edition)"',
      'KERNEL="WebReact 19.0.0"',
      'SHELL="/bin/portfolio-sh"',
      `HOST="${hostname}"`,
    ].join('\n'),
  },
  '/home': {
    type: 'dir',
    children: [handle],
  },
  [`/home/${handle}`]: {
    type: 'dir',
    children: ['about.md', 'skills.json', 'contact.txt', 'achievements.txt', 'projects'],
  },
  [`/home/${handle}/about.md`]: {
    type: 'file',
    content: [
      `# ${profile.name} — ${profile.role}`,
      `Location:  ${profile.location}`,
      `Education: ${profile.education}`,
      `Status:    ${profile.status}`,
      '',
      ...(profile.bio || []),
    ].join('\n'),
  },
  [`/home/${handle}/skills.json`]: {
    type: 'file',
    content: JSON.stringify(skills, null, 2),
  },
  [`/home/${handle}/contact.txt`]: {
    type: 'file',
    content: [
      `Email:    ${links.email || 'N/A'}`,
      `GitHub:   ${links.github || 'N/A'}`,
      `LinkedIn: ${links.linkedin || 'N/A'}`,
      `Kaggle:   ${links.kaggle || 'N/A'}`,
      `LeetCode: ${links.leetcode || 'N/A'}`,
    ].join('\n'),
  },
  [`/home/${handle}/achievements.txt`]: {
    type: 'file',
    content: [
      `${profile.name} — Achievements & Certifications`,
      '='.repeat(50),
      '',
      ...achievements.map((a) => `  • ${a}`),
    ].join('\n'),
  },
  [`/home/${handle}/projects`]: {
    type: 'dir',
    children: projects.map((p) => `${p.id}.md`),
  },
};

projects.forEach((p) => {
  virtualFileSystem[`/home/${handle}/projects/${p.id}.md`] = {
    type: 'file',
    content: [
      `# ${p.title}`,
      `Category: ${p.category}`,
      `Stack:    ${(p.stack || []).join(', ')}`,
      '',
      p.tagline,
      '',
      p.description,
      '',
      'Highlights:',
      ...(p.highlights || []).map((h) => `  * ${h}`),
      '',
      p.github ? `GitHub: ${p.github}` : '',
      p.demo ? `Demo:   ${p.demo}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  };
});

export const HOME_DIR = `/home/${handle}`;

export function resolvePath(cwd, target = '') {
  if (!target || target === '~') return HOME_DIR;
  let raw = target;
  if (raw.startsWith('~/')) {
    raw = `${HOME_DIR}/${raw.slice(2)}`;
  } else if (!raw.startsWith('/')) {
    raw = `${cwd === '/' ? '' : cwd}/${raw}`;
  }

  const parts = raw.split('/').filter(Boolean);
  const stack = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      stack.pop();
    } else {
      stack.push(part);
    }
  }
  return '/' + stack.join('/');
}
