const RULES = [
  ['bug', /\b(bug|crash(es|ed)?|errors?|broken|fails?|failed)\b/i],
  ['documentation', /\b(docs?|documentation|readme|typos?)\b/i],
  ['enhancement', /\b(feature|add|improve|support)\b/i],
  ['question', /(\?\s*$|^\s*how\b)/i],
];

export function suggestLabel(title) {
  const match = RULES.find(([, pattern]) => pattern.test(title));
  return match ? match[0] : 'needs-triage';
}
