import { expect, it } from 'vitest';
import { filterVoiceProfiles } from './voice-library-search';

const voices = [
  {
    id: 'one',
    name: 'Studio A',
    kind: 'clone' as const,
    instruct: 'warm',
    ref_text: null,
    language: 'Chinese',
    personality: 'narrator',
  },
  {
    id: 'two',
    name: 'Studio B',
    kind: 'design' as const,
    instruct: 'bright',
    ref_text: null,
    language: 'English',
    personality: null,
  },
];

it('searches multiple metadata fields and normalizes full-width characters', () => {
  expect(filterVoiceProfiles(voices, 'all', '\uff33\uff34\uff35\uff24\uff29\uff2f chinese narrator')).toEqual([voices[0]]);
  expect(filterVoiceProfiles(voices, 'all', 'english warm')).toEqual([]);
});

it('combines search with kind filtering and preserves original order', () => {
  expect(filterVoiceProfiles(voices, 'design', 'studio')).toEqual([voices[1]]);
  expect(filterVoiceProfiles(voices, 'all', '  ')).toEqual(voices);
  expect(filterVoiceProfiles(voices, 'clone', 'bright')).toEqual([]);
});
