import type { Profile } from '@/lib/api/types';

type SearchableProfile = Pick<Profile, 'name' | 'kind' | 'instruct' | 'ref_text' | 'language' | 'personality'>;

function normalize(value: string): string {
  return value.normalize('NFKC').toLowerCase().trim();
}

/** Match all search terms across metadata without altering or uploading a profile. */
export function filterVoiceProfiles<T extends SearchableProfile>(
  profiles: readonly T[],
  kind: 'all' | Profile['kind'],
  query: string,
): T[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return profiles.filter((profile) => {
    if (kind !== 'all' && profile.kind !== kind) return false;
    const searchable = normalize(
      [profile.name, profile.instruct, profile.ref_text, profile.language, profile.personality]
        .filter(Boolean)
        .join(' '),
    );
    return terms.every((term) => searchable.includes(term));
  });
}
