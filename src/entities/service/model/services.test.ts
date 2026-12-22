import { describe, expect, it } from 'vitest';
import { findService, statusLabel } from './services';

describe('대한 어린이 한자 출시 정보', () => {
  it('출시됨으로 표시하고 구글 플레이 앱 페이지로 잇는다', () => {
    const app = findService('daehan-kids-hanja')!;
    expect(statusLabel(app)).toBe('출시됨');
    expect(app.platforms).toBe('안드로이드');
    expect(app.url).toBe('https://play.google.com/store/apps/details?id=kr.daehankidshanja.app');
  });
});
