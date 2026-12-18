import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCHITECTURE_HOTSPOTS,
  CONSERVATION_STEPS,
  TIMELINE_ENTRIES,
} from '../data/heritageData';
import {
  calculatePledgeCompletion,
  filterTimelineEntries,
  getArchitectureHotspotById,
  parseSavedPledges,
  serializeSavedPledges,
  togglePledgeId,
} from './heritageLogic';

test('filterTimelineEntries filters by category and sorts chronologically', () => {
  const craftEntries = filterTimelineEntries(TIMELINE_ENTRIES, 'craft');
  assert.ok(craftEntries.length >= 4);
  assert.equal(craftEntries[0].id, '1887-shoemaking');
  for (let i = 1; i < craftEntries.length; i++) {
    assert.ok(craftEntries[i].sortYear >= craftEntries[i - 1].sortYear);
  }
});

test('filterTimelineEntries searches across bilingual copy and source citations', () => {
  const matchesEn = filterTimelineEntries(TIMELINE_ENTRIES, 'all', 'tornado', 'en');
  assert.equal(matchesEn.length, 1);
  assert.equal(matchesEn[0].id, '2018-icp-tornado');

  const matchesFil = filterTimelineEntries(TIMELINE_ENTRIES, 'all', 'buhawi', 'fil');
  assert.equal(matchesFil.length, 1);
  assert.equal(matchesFil[0].id, '2018-icp-tornado');
});

test('getArchitectureHotspotById returns matching hotspot or falls back to first', () => {
  const capiz = getArchitectureHotspotById(ARCHITECTURE_HOTSPOTS, 'capiz');
  assert.equal(capiz?.id, 'capiz');

  const fallback = getArchitectureHotspotById(ARCHITECTURE_HOTSPOTS, 'nonexistent');
  assert.equal(fallback?.id, ARCHITECTURE_HOTSPOTS[0].id);
});

test('togglePledgeId and calculatePledgeCompletion update counts cleanly', () => {
  const validIds = CONSERVATION_STEPS.map((s) => s.id);
  let selected: string[] = [];

  selected = togglePledgeId(selected, validIds[0]);
  selected = togglePledgeId(selected, validIds[2]);
  assert.deepEqual(selected, [validIds[0], validIds[2]]);

  const progress = calculatePledgeCompletion(selected, validIds);
  assert.equal(progress.count, 2);
  assert.equal(progress.total, 6);
  assert.equal(progress.percentage, 33);

  selected = togglePledgeId(selected, validIds[0]);
  assert.deepEqual(selected, [validIds[2]]);
});

test('parseSavedPledges sanitizes invalid JSON and unknown IDs', () => {
  const validIds = CONSERVATION_STEPS.map((s) => s.id);
  assert.deepEqual(parseSavedPledges('not-json', validIds), []);
  assert.deepEqual(
    parseSavedPledges(
      JSON.stringify([validIds[0], 'bogus-id', validIds[0], validIds[1]]),
      validIds
    ),
    [validIds[0], validIds[1]]
  );
  const serialized = serializeSavedPledges([validIds[1], validIds[1]]);
  assert.deepEqual(parseSavedPledges(serialized, validIds), [validIds[1]]);
});
