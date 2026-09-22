import {
  simplifyRecordLabels,
  toSimplifiedChinese,
  toTraditionalChinese
} from './chineseConversion';

describe('Chinese language conversion', () => {
  test('converts Hong Kong Traditional Chinese website copy to Simplified Chinese', () => {
    expect(toSimplifiedChinese('繁體中文與機械人服務'))
      .toBe('繁体中文与机器人服务');
  });

  test('converts nested text without changing application data keys', () => {
    expect(toSimplifiedChinese({ title: '最新消息', tags: ['機械人'] }))
      .toEqual({ title: '最新消息', tags: ['机器人'] });
  });

  test('converts visible specification labels as well as their values', () => {
    expect(simplifyRecordLabels({ '技術規格': '雲端控制' }))
      .toEqual({ '技术规格': '云端控制' });
  });

  test('normalises common Simplified Chinese chatbot terms', () => {
    expect(toTraditionalChinese('介绍机器人课程和服务'))
      .toBe('介紹機械人課程和服務');
  });
});
