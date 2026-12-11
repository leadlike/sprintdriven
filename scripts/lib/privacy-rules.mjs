// Privacy rules for the public framework repository.
// The built-in rules below are generic. Organization-specific terms (names of
// people, employers, clients, internal systems) must NOT be written here,
// because this file is public: put them in an untracked `.privacy-denylist`
// file or in the PRIVACY_DENYLIST environment variable (one term per line).

/** Domains that may appear in URLs. Subdomains are allowed. */
export const ALLOWED_URL_HOSTS = [
  'github.com',
  'img.shields.io',
  'kiro.dev',
  'semver.org',
  'keepachangelog.com',
  'json-schema.org',
  'www.contributor-covenant.org',
  'docs.github.com',
  'developer.salesforce.com',
  'www.conventionalcommits.org',
  'example.com',
  'example.org',
];

/** Email domains reserved for documentation (RFC 2606). */
export const ALLOWED_EMAIL_DOMAINS = ['example.com', 'example.org', 'example.net'];

/**
 * Paths (prefixes) where a non-Latin script is expected, with the Unicode
 * ranges allowed there.
 */
export const LOCALIZED_PATHS = [
  { prefix: 'docs/templates/tracker-comments/he/', script: 'hebrew' },
];

const SCRIPTS = {
  hebrew: /[\u0590-\u05FF]/u,
  arabic: /[\u0600-\u06FF]/u,
  cyrillic: /[\u0400-\u04FF]/u,
};

/** Each rule: id, description, regex (global), optional filter(match, file). */
export const RULES = [
  {
    id: 'email',
    description: 'Email address',
    regex: /[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}/g,
    allow: (match) => ALLOWED_EMAIL_DOMAINS.some((d) => match.toLowerCase().endsWith(`@${d}`)),
  },
  {
    id: 'phone',
    description: 'Phone number',
    regex: /(?<![\w/.-])(?:\+\d{1,3}[ .-]?\(?\d{1,4}\)?[ .-]?\d{2,4}[ .-]?\d{3,4}(?:[ .-]?\d{2,4})?|0\d{1,2}-\d{3}-?\d{4})(?![\w/-])/g,
  },
  {
    id: 'salesforce-id',
    description: 'Salesforce record or org ID (15 or 18 characters with a known key prefix)',
    regex: /\b(?:00D|005|001|003|006|500|00e|0PS|00G|01p|0Af)[A-Za-z0-9]{12}(?:[A-Za-z0-9]{3})?\b/g,
    allow: (match) => /^[0-9a-f]+$/.test(match) && match.length > 18,
  },
  {
    id: 'salesforce-instance-url',
    description: 'Salesforce instance or community URL',
    regex: /\b[A-Za-z0-9-]+(?:--[A-Za-z0-9]+)?\.(?:my\.salesforce\.com|lightning\.force\.com|my\.site\.com|sandbox\.my\.salesforce\.com|visualforce\.com|my\.salesforce-sites\.com)\b/gi,
  },
  {
    id: 'url-host',
    description: 'URL to a host outside the allowlist',
    regex: /https?:\/\/([A-Za-z0-9.-]+)/g,
    allow: (match) => {
      const host = match.replace(/^https?:\/\//, '').toLowerCase();
      return ALLOWED_URL_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
    },
  },
  {
    id: 'government-domain',
    description: 'Government domain',
    regex: /\b[A-Za-z0-9-]+\.gov(?:\.[a-z]{2})?\b/gi,
  },
  {
    id: 'work-item-number',
    description: 'Real-looking work item number (use <item-ref> placeholders)',
    regex: /\b(?:Bug|Task|PBI|User Story|Feature|Epic|CR|WI|TFS)\s*#?\s*\d{3,}\b/gi,
  },
  {
    id: 'secret',
    description: 'Credential or secret pattern',
    regex: /(?:AKIA[0-9A-Z]{16}|force:\/\/[A-Za-z0-9._~%+-]+:[^\s@]*@[A-Za-z0-9.-]+|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[abprs]-[A-Za-z0-9-]{10,}|gh[pousr]_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9]{20,}|Bearer\s+eyJ[A-Za-z0-9._-]{20,})/g,
  },
];

/** Returns the list of non-Latin scripts found in a line that are not allowed for the file. */
export function forbiddenScripts(line, file) {
  const allowed = LOCALIZED_PATHS.filter((p) => file.startsWith(p.prefix)).map((p) => p.script);
  return Object.entries(SCRIPTS)
    .filter(([name, re]) => !allowed.includes(name) && re.test(line))
    .map(([name]) => name);
}

/** Parses denylist text: one term per line, `#` comments, case-insensitive. */
export function parseDenylist(text) {
  return (text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
}

/** Parses allowlist text: lines of `path-prefix:regex` to ignore known false positives. */
export function parseAllowlist(text) {
  return (text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const i = l.indexOf(':');
      return { prefix: l.slice(0, i), regex: new RegExp(l.slice(i + 1)) };
    });
}

/**
 * Scans one file's content.
 * @returns {{file:string,line:number,rule:string,match:string}[]}
 */
export function scanContent(file, content, { denylist = [], allowlist = [] } = {}) {
  const findings = [];
  const lines = content.split(/\r?\n/);
  const deny = denylist.map((t) => ({ term: t, re: termRegExp(t) }));
  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    const ignored = (m) => allowlist.some((a) => file.startsWith(a.prefix) && a.regex.test(m));
    for (const rule of RULES) {
      for (const m of line.matchAll(rule.regex)) {
        const match = m[0];
        if (rule.allow && rule.allow(match, file)) continue;
        if (ignored(match)) continue;
        findings.push({ file, line: lineNo, rule: rule.id, match });
      }
    }
    for (const script of forbiddenScripts(line, file)) {
      if (!ignored(line)) findings.push({ file, line: lineNo, rule: `script-${script}`, match: '(non-Latin text)' });
    }
    for (const d of deny) {
      if (d.re.test(line) && !ignored(d.term)) {
        findings.push({ file, line: lineNo, rule: 'denylist', match: '(denylisted term)' });
      }
    }
  });
  return findings;
}

/** Whole-word, case-insensitive match for a denylist term. */
export function termRegExp(term) {
  const start = /^\w/.test(term) ? '(?<![\\w])' : '';
  const end = /\w$/.test(term) ? '(?![\\w])' : '';
  return new RegExp(`${start}${escapeRegExp(term)}${end}`, 'iu');
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
