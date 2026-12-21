// Shared by the site and the autopilot: event type from its name and tags.
// hackathon | game-jam | ideathon | competition
export function guessType(name, tags = []) {
  const t = `${name} ${tags.join(' ')}`.toLowerCase();
  if (/game ?jam|\bjam\b|геймджем/.test(t)) return 'game-jam';
  if (/ideathon|идеатон|pitch|питч/.test(t)) return 'ideathon';
  if (/olymp|олимпиад|турнир|tournament|championship|чемпионат|robocon|infomatrix|contest|конкурс|bowl|awards|legathon/.test(t)) return 'competition';
  return 'hackathon';
}
