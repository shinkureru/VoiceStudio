import type { CloneSettings } from '@/lib/store/clone-settings';
import { samplingStepRange } from '@/lib/audio/quality';

export const QUALITY_PRESET_KEY = 'voicestudio.custom.quality-preset.v1';
type QualityValues = Pick<CloneSettings, 'wavBits' | 'steps' | 'effectPreset'>;
export type QualityPreset = QualityValues & { engineId: string };

export function parseQualityPreset(raw: string | null): QualityPreset | null {
  try {
    const v: unknown = JSON.parse(raw ?? 'null');
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const { engineId, wavBits, steps, effectPreset } = v as Record<string, unknown>;
    if (typeof engineId !== 'string' || !engineId.trim() || engineId.length > 128) return null;
    if (wavBits !== 16 && wavBits !== 24 && wavBits !== 32) return null;
    if (effectPreset !== 'broadcast' && effectPreset !== 'raw') return null;
    const range = samplingStepRange(engineId);
    if (steps !== null && (typeof steps !== 'number' || !Number.isInteger(steps) ||
        !range || steps < range[0] || steps > range[1])) return null;
    return { engineId, wavBits, steps, effectPreset };
  } catch {
    return null;
  }
}

export function readQualityPreset(): QualityPreset | null {
  try {
    return parseQualityPreset(localStorage.getItem(QUALITY_PRESET_KEY));
  } catch {
    return null;
  }
}

export function writeQualityPreset(preset: QualityPreset | null): boolean {
  try {
    if (preset) localStorage.setItem(QUALITY_PRESET_KEY, JSON.stringify(preset));
    else localStorage.removeItem(QUALITY_PRESET_KEY);
    return true;
  } catch {
    return false;
  }
}

export function qualityValuesForEngine(preset: QualityPreset | null, engineId?: string): QualityValues | null {
  if (!preset || preset.engineId !== engineId) return null;
  const { wavBits, steps, effectPreset } = preset;
  return { wavBits, steps, effectPreset };
}
