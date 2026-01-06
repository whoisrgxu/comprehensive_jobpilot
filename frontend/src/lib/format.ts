export function formatScore(score: number) {
  return `${Math.round(score)}%`;
}

export function clampScore(score: number) {
  if (Number.isNaN(score)) return 0;
  return Math.min(100, Math.max(0, score));
}

export function summarizeText(text: string, limit = 320) {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit).trim()}...`;
}
