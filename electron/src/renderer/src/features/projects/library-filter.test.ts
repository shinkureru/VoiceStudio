import { expect, it } from 'vitest';
import { countByFilter, matchesFilter, matchesLibrarySearch } from './library-filter';

it('keeps History takes, voices, transcripts and exports out of All projects', () => {
  expect(matchesFilter('dub', 'all')).toBe(true);
  expect(matchesFilter('stories', 'all')).toBe(true);
  expect(matchesFilter('audiobooks', 'all')).toBe(true);
  for (const kind of ['history', 'profiles', 'transcripts', 'exports'] as const) {
    expect(matchesFilter(kind, 'all')).toBe(false);
    expect(matchesFilter(kind, kind)).toBe(true);
  }
});

it('counts All projects from projects only', () => {
  const counts = countByFilter(['dub', 'stories', 'history', 'history', 'profiles']);
  expect(counts.all).toBe(2);
  expect(counts.history).toBe(2);
  expect(counts.exports).toBe(0);
});

it('matches multiple project terms and full-width input without changing the library scope', () => {
  const row = { name: 'Studio A', subtitle: 'English dubbing' };
  expect(matchesLibrarySearch(row, 'STUDIO english')).toBe(true);
  expect(matchesLibrarySearch(row, '\uFF33\uFF34\uFF35\uFF24\uFF29\uFF2F dubbing')).toBe(true);
  expect(matchesLibrarySearch(row, 'studio Japanese')).toBe(false);
  expect(matchesLibrarySearch(row, '   ')).toBe(true);
});
