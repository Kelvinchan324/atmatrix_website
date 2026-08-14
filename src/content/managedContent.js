import localContent from './content.json';
import zhHantContent from './zhHantContent';
import { simplifyRecordLabels, toSimplifiedChinese } from './chineseConversion';

const details = item => item.details || {};
const image = item => item.image || details(item).image || './assets/logo.png';
const levelCode = value => ({
  Foundation: 'F',
  Explorer: 'E',
  Advanced: 'A',
  'Advanced capstone': 'A+',
  'Foundation–Explorer': 'F–E',
  'Explorer–Advanced': 'E–A'
}[value] || value || '—');
const zhLevels = {
  Foundation: '基礎級',
  Explorer: '探索級',
  Advanced: '進階級',
  'Advanced capstone': '進階綜合專題',
  'Foundation–Explorer': '基礎至探索級',
  'Explorer–Advanced': '探索至進階級'
};
const zhAges = {
  'Ages 7–12': '7至12歲',
  'Ages 7–13': '7至13歲',
  'Ages 8–13': '8至13歲',
  'Ages 10–15': '10至15歲',
  'Ages 10–16': '10至16歲',
  'Ages 10–18': '10至18歲',
  'Ages 11–18': '11至18歲',
  'Ages 12–18': '12至18歲',
  'Ages 13–18': '13至18歲'
};
const zhForms = {
  'Primary 2–6': '小學二至六年級',
  'Primary 2–Secondary 1': '小學二年級至中學一年級',
  'Primary 3–Secondary 1': '小學三年級至中學一年級',
  'Primary 5–Secondary 3': '小學五年級至中學三年級',
  'Primary 5–Secondary 4': '小學五年級至中學四年級',
  'Primary 5–Secondary 6': '小學五年級至中學六年級',
  'Primary 6–Secondary 6': '小學六年級至中學六年級',
  'Secondary 1–6': '中學一至六年級',
  'Secondary 2–6': '中學二至六年級'
};
const zhPrerequisites = {
  None: '無',
  'None; basic coding is helpful': '無；具備基本編程知識更佳',
  'Basic Python knowledge': '基本 Python 知識',
  'At least one STEAM Car course': '最少完成一項 STEAM 智能車課程',
  'Algebra and basic Python': '代數及基本 Python',
  'Programming and electronics recommended': '建議具備編程及電子知識'
};
const mapCourse = (course, language = 'en') => {
  const courseDetails = details(course);
  const isZh = language === 'zh-Hant' || language === 'zh-Hans';
  const academicLevel = isZh ? (zhLevels[courseDetails.academicLevel] || courseDetails.academicLevel) : courseDetails.academicLevel;
  const targetAge = isZh ? (zhAges[courseDetails.targetAge] || courseDetails.targetAge) : courseDetails.targetAge;
  const schoolForm = isZh ? (zhForms[courseDetails.schoolForm] || courseDetails.schoolForm) : courseDetails.schoolForm;
  const prerequisite = isZh ? (zhPrerequisites[courseDetails.prerequisite] || courseDetails.prerequisite) : courseDetails.prerequisite;
  const duration = isZh && courseDetails.duration === '~26 learning hours' ? '約 26 小時學習時數' : courseDetails.duration;
  const audience = isZh && targetAge && schoolForm
    ? `適合${targetAge}；${schoolForm}。先修要求：${prerequisite || '無'}。`
    : courseDetails.audience || '';
  const mappedCourse = {
  id: course.id,
  title: course.title,
  image: image(course),
  summary: course.description,
  academicLevel: academicLevel || '',
  levelCode: levelCode(courseDetails.academicLevel),
  courseNumber: courseDetails.courseNumber || '',
  targetAge: targetAge || '',
  schoolForm: schoolForm || '',
  prerequisite: prerequisite || '',
  duration: duration || '',
  outcome: courseDetails.outcome || '',
  audience,
  topics: courseDetails.topics || []
  };
  return language === 'zh-Hans' ? toSimplifiedChinese(mappedCourse) : mappedCourse;
};
const localize = (section, item, language) => {
  if (language !== 'zh-Hant' && language !== 'zh-Hans') return item;
  const translation = zhHantContent[section]?.[item.id];
  const localizedItem = translation
    ? { ...item, ...translation, details: { ...details(item), ...(translation.details || {}) } }
    : item;
  return language === 'zh-Hans' ? toSimplifiedChinese(localizedItem) : localizedItem;
};

export const withManagedTracks = (defaults, language = 'en') => {
  const localTracks = (localContent.tracks || []).map(item => localize('tracks', item, language));
  if (localTracks.length) {
    const tracks = localTracks.map((track, index) => ({ id: track.id, number: String(index + 1).padStart(2, '0'), title: track.title, shortTitle: details(track).shortTitle || track.title, description: track.description, color: track.color || '#667eea', courses: [] }));
    (localContent.courses || []).map(item => localize('courses', item, language)).forEach(course => { const track = tracks.find(entry => entry.id === course.trackId); if (track) track.courses.push(mapCourse(course, language)); });
    return tracks;
  }
  const updatedDefaults = defaults.map(track => {
    const override = localTracks.find(item => item.id === track.id);
    if (!override) return track;
    return { ...track, title: override.title || track.title, description: override.description || track.description, color: override.color || track.color, shortTitle: details(override).shortTitle || track.shortTitle };
  });
  const addedTracks = localTracks.filter(track => !defaults.some(item => item.id === track.id)).map((track, index) => ({
    id: track.id,
    number: String(updatedDefaults.length + index + 1).padStart(2, '0'),
    title: track.title,
    shortTitle: details(track).shortTitle || track.title,
    description: track.description,
    color: track.color || '#667eea',
    courses: []
  }));
  const tracks = [...updatedDefaults, ...addedTracks].map(track => ({ ...track, courses: [...track.courses] }));
  (localContent.courses || []).map(item => localize('courses', item, language)).forEach(course => {
    const track = tracks.find(entry => entry.id === course.trackId);
    if (track) track.courses.push(mapCourse(course, language));
  });
  return tracks;
};

const choose = (items, defaults, map) => items?.length ? items.map(map) : defaults;
export const withManagedServices = (defaults, language = 'en') => choose(localContent.services, defaults, original => { const item = localize('services', original, language); const base = defaults.find(entry => entry.id === item.id) || {}; const specifications = details(item).specifications || {}; return { ...base, id: item.id, title: item.title, description: item.description, fullDescription: details(item).fullDescription || item.description, image: image(item), features: details(item).features || [], specifications: language === 'zh-Hans' ? simplifyRecordLabels(specifications) : specifications, applications: details(item).applications || [], color: item.color || base.color || '#35d0df', gradient: `linear-gradient(135deg, ${item.color || base.color || '#35d0df'}, #17243a)` }; });
export const withManagedRnd = (defaults, language = 'en') => choose(localContent.rnd, defaults, original => { const item = localize('rnd', original, language); return ({ ...(defaults.find(entry => entry.id === item.id) || {}), id: item.id, title: item.title, description: item.description, image: image(item), color: item.color || details(item).color || '#35d0df', ...details(item) }); });
export const withManagedNews = (defaults, language = 'en') => choose(localContent.news, defaults, original => { const item = localize('news', original, language); return ({
  id: item.id,
  title: item.title,
  date: item.date,
  category: item.category || 'Company News',
  excerpt: item.description,
  body: details(item).body || item.description,
  image: image(item),
  alt: details(item).alt || item.title,
  tags: item.tags || details(item).tags || []
}); });
