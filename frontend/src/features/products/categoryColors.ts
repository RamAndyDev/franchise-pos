/** Distinct category accents for catalogue chips; unknown names fall back to brand primary. */
export const CATEGORY_COLORS: Record<string, string> = {
  'Zest Collection': '#D97706',
  'Garden Collection': '#2563EB',
  'Harvest Collection': '#7C3AED',
  'The Reserve': '#1E2A5A',
  'Kulfi Heritage': '#635BFF',
};

export const DEFAULT_CATEGORY_COLOR = '#1E2A5A';

const FALLBACK_PALETTE = ['#635BFF', '#2563EB', '#D97706', '#7C3AED', '#0F766E', '#BE185D'];

export function categoryColor(name: string | null | undefined): string {
  if (!name) return DEFAULT_CATEGORY_COLOR;
  if (CATEGORY_COLORS[name]) return CATEGORY_COLORS[name];
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash + name.charCodeAt(i) * (i + 1)) % 997;
  return FALLBACK_PALETTE[hash % FALLBACK_PALETTE.length];
}
