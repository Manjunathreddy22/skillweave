/**
 * Smart Match Engine
 * Calculates how well a student's skills match a project's required skills.
 * Normalizes aliases/casing so e.g. "React.js" matches "React" and "Tailwind" matches "Tailwind CSS".
 */

const SKILL_ALIASES = {
  reactjs: 'react',
  'react.js': 'react',
  nextjs: 'next.js',
  nodejs: 'node.js',
  expressjs: 'express',
  tailwindcss: 'tailwind css',
  tailwind: 'tailwind css',
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  postgres: 'postgresql',
  springboot: 'spring boot',
  'spring-boot': 'spring boot',
  rest: 'rest api',
  'rest apis': 'rest api',
  figma: 'figma',
  uiux: 'ui/ux',
  'ui/ux design': 'ui/ux',
};

export function normalizeSkill(skill = '') {
  const cleaned = skill.trim().toLowerCase();
  return SKILL_ALIASES[cleaned] || cleaned;
}

export function calculateSkillMatch(studentSkills = [], requiredSkills = []) {
  if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) {
    return { percentage: 0, matched: [], missing: [] };
  }

  const normalizedStudent = new Set(studentSkills.map(normalizeSkill));
  const matched = [];
  const missing = [];

  for (const req of requiredSkills) {
    const normReq = normalizeSkill(req);
    if (normalizedStudent.has(normReq)) {
      matched.push(req);
    } else {
      missing.push(req);
    }
  }

  const percentage = Math.round((matched.length / requiredSkills.length) * 100);
  return { percentage, matched, missing };
}

export function getMatchTier(percentage) {
  if (percentage >= 80) {
    return {
      label: 'Excellent Match',
      color: '#0ea5e9',
      textClass: 'text-sky-600 dark:text-sky-400',
      badgeClass:
        'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
    };
  }
  if (percentage >= 60) {
    return {
      label: 'Strong Match',
      color: '#2563eb',
      textClass: 'text-blue-600 dark:text-blue-400',
      badgeClass:
        'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:border-blue-500/30',
    };
  }
  if (percentage >= 40) {
    return {
      label: 'Partial Match',
      color: '#d97706',
      textClass: 'text-amber-600 dark:text-amber-400',
      badgeClass:
        'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    };
  }
  return {
    label: 'Stretch Role',
    color: '#64748b',
    textClass: 'text-slate-600 dark:text-slate-400',
    badgeClass:
      'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-500/15 dark:text-slate-300 dark:border-slate-500/30',
  };
}
