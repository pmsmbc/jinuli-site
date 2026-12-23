import { describe, expect, it } from 'vitest';
import { HANJA, hanjaOfLevel, readingOf } from './hanja';
import { LEVELS, TOTAL_HANJA, TOTAL_MOCK_EXAMS, TOTAL_QUESTIONS, findLevel, lowerLevels, nextLevel } from './levels';

describe('급수', () => {
  it('누적 한자 수는 신출 수를 8급부터 더한 값이다', () => {
    let sum = 0;
    for (const l of LEVELS) {
      sum += l.newCount;
      expect(l.hanjaTotal).toBe(sum);
    }
    expect(LEVELS.map((l) => l.hanjaTotal)).toEqual([30, 50, 70, 100, 250]);
  });
  it('합계는 앱 1.1.0 과 같다', () => {
    expect([TOTAL_HANJA, TOTAL_MOCK_EXAMS, TOTAL_QUESTIONS]).toEqual([250, 50, 17242]);
  });
  it('최소 정답 수 × 배점이 합격 점수 이상이고, 하나 적으면 미달이다', () => {
    for (const l of LEVELS) {
      expect(l.minCorrect * l.pointsPerQuestion).toBeGreaterThanOrEqual(l.passScore);
      expect((l.minCorrect - 1) * l.pointsPerQuestion).toBeLessThan(l.passScore);
    }
  });
  it('아래 급수·다음 급수를 찾는다', () => {
    expect(lowerLevels('8')).toEqual([]);
    expect(lowerLevels('6').map((l) => l.id)).toEqual(['8', '7']);
    expect(nextLevel('7')?.id).toBe('6');
    expect(nextLevel('j5')?.id).toBe('5');
    expect(nextLevel('5')).toBeUndefined();
    expect(findLevel('4')).toBeUndefined();
  });
});

describe('배정 한자', () => {
  it('급수별 신출 수가 급수 표와 맞고 모두 250자다', () => {
    for (const l of LEVELS) expect(hanjaOfLevel(l.id)).toHaveLength(l.newCount);
    expect(HANJA).toHaveLength(250);
  });
  it('한자가 겹치지 않고 훈·음이 비어 있지 않다', () => {
    expect(new Set(HANJA.map((h) => h.char)).size).toBe(250);
    for (const h of HANJA) {
      expect(h.hun).not.toBe('');
      expect(h.eum).not.toBe('');
      expect(h.strokes).toBeGreaterThan(0);
    }
  });
  it('낱말이 없는 한자는 앱에도 낱말이 없는 5급 17자뿐이다', () => {
    const empty = HANJA.filter((h) => h.words.length === 0);
    expect(empty.map((h) => h.char).sort()).toEqual([...'首詩示植神午軍韓社邑對黃會孝刀性冬'].sort());
    expect(empty.every((h) => h.level === '5')).toBe(true);
  });
  it('음이 둘인 한자만 훈·음을 둘 다 보인다', () => {
    const two = HANJA.filter((h) => readingOf(h).includes(' · '));
    expect(Object.fromEntries(two.map((h) => [h.char, readingOf(h)]))).toEqual({
      車: '수레 거 · 수레 차',
      不: '아니 불 · 아니 부',
      樂: '즐거울 락 · 풍류 악',
      便: '편할 편 · 똥오줌 변',
    });
  });
});
