import {
  ArchitectureHotspot,
  Language,
  TimelineCategory,
  TimelineEntry,
} from '../data/heritageData';

export function filterTimelineEntries(
  entries: TimelineEntry[],
  category: TimelineCategory,
  searchQuery = '',
  lang: Language = 'en'
): TimelineEntry[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return [...entries]
    .filter((entry) => {
      if (category !== 'all' && entry.category !== category) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = [
        entry.yearLabel,
        entry.title[lang],
        entry.summary[lang],
        entry.detail[lang],
        entry.sourceRef,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => a.sortYear - b.sortYear);
}

export function getArchitectureHotspotById(
  hotspots: ArchitectureHotspot[],
  id: string
): ArchitectureHotspot | undefined {
  return hotspots.find((spot) => spot.id === id) ?? hotspots[0];
}

export function togglePledgeId(currentIds: string[], targetId: string): string[] {
  if (currentIds.includes(targetId)) {
    return currentIds.filter((id) => id !== targetId);
  }
  return [...currentIds, targetId];
}

export function calculatePledgeCompletion(
  selectedIds: string[],
  validIds: string[]
): { count: number; total: number; percentage: number } {
  const validSet = new Set(validIds);
  const uniqueValidSelected = new Set(selectedIds.filter((id) => validSet.has(id)));
  const total = validIds.length;
  const count = uniqueValidSelected.size;
  const percentage = total === 0 ? 0 : Math.round((count / total) * 100);
  return { count, total, percentage };
}

export function parseSavedPledges(raw: string | null, validIds: string[]): string[] {
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    const validSet = new Set(validIds);
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string' && validSet.has(item)))
    );
  } catch {
    return [];
  }
}

export function serializeSavedPledges(ids: string[]): string {
  return JSON.stringify(Array.from(new Set(ids)));
}
