import { expect, it } from 'vitest';
import zhTW from './locales/zh-TW.json';

it('uses Taiwan audio-workflow terminology rather than unrelated machine translations', () => {
  expect(zhTW.common.play).toBe('\u64ad\u653e');
  expect(zhTW.clone.auto).toBe('\u81ea\u52d5');
  expect(zhTW.clone.transcript).toBe('\u9010\u5b57\u7a3f');
  expect(zhTW.projects.export).toBe('\u532f\u51fa');
  expect(zhTW.nav.transcribe).toBe('\u8a9e\u97f3\u8f49\u6587\u5b57');
});

it('preserves synthesis and error interpolation', () => {
  expect(zhTW.clone.synthesizing).toContain('{{seconds}}');
  expect(zhTW.clone.history_delete_failed).toContain('{{message}}');
});
