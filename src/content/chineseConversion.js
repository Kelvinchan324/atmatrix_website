import { Converter } from 'opencc-js/t2cn';

const hkTraditionalToSimplified = Converter({ from: 'hk', to: 'cn' });

const applyPreferredTerms = text => text
  .replaceAll('机械人', '机器人');

export const toSimplifiedChinese = value => {
  if (typeof value === 'string') return applyPreferredTerms(hkTraditionalToSimplified(value));
  if (Array.isArray(value)) return value.map(toSimplifiedChinese);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [key, toSimplifiedChinese(nestedValue)])
    );
  }
  return value;
};

export const toTraditionalChinese = value => {
  if (typeof value !== 'string') return value;
  const commonWebsiteTerms = [
    ['简体', '簡體'], ['课程', '課程'], ['服务', '服務'], ['联系', '聯絡'],
    ['新闻', '新聞'], ['研发', '研發'], ['机器人', '機械人'], ['项目', '項目'],
    ['学习', '學習'], ['团队', '團隊'], ['介绍', '介紹'], ['信息', '資料'],
    ['地址', '地址'], ['邮箱', '電郵'], ['合作', '合作'], ['投资', '投資']
  ];
  return commonWebsiteTerms.reduce(
    (converted, [simplified, traditional]) => converted.replaceAll(simplified, traditional),
    value
  );
};

export const simplifyRecordLabels = record => Object.fromEntries(
  Object.entries(record || {}).map(([key, value]) => [
    toSimplifiedChinese(key),
    toSimplifiedChinese(value)
  ])
);
