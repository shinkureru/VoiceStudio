import { expect, it } from 'vitest';
import { parseQualityPreset, qualityValuesForEngine } from './quality-preset';

it('validates the saved snapshot and refuses incompatible engines', () => {
  const preset = parseQualityPreset(JSON.stringify({ engineId: 'omnivoice', wavBits: 24, steps: 32, effectPreset: 'raw', text: 'not part of a preset' }));
  expect(qualityValuesForEngine(preset, 'omnivoice')).toEqual({ wavBits: 24, steps: 32, effectPreset: 'raw' });
  expect(qualityValuesForEngine(preset, 'supertonic3')).toBeNull();
  expect(parseQualityPreset('invalid')).toBeNull();
  expect(parseQualityPreset(JSON.stringify({ engineId: 'supertonic3', wavBits: 24, steps: 32, effectPreset: 'raw' }))).toBeNull();
});
