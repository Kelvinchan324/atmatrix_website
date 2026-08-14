import localContent from './content.json';
import zhHantContent from './zhHantContent';

const details = item => item.details || {};
const image = item => item.image || details(item).image || './assets/logo.png';
const localize = (section, item, language) => {
  if (language !== 'zh-Hant') return item;
  const translation = zhHantContent[section]?.[item.id];
  if (!translation) return item;
  return { ...item, ...translation, details: { ...details(item), ...(translation.details || {}) } };
};

export const withManagedTracks = (defaults, language = 'en') => {
  const localTracks = (localContent.tracks || []).map(item => localize('tracks', item, language));
  if (localTracks.length) {
    const tracks = localTracks.map((track, index) => ({ id: track.id, number: String(index + 1).padStart(2, '0'), title: track.title, shortTitle: details(track).shortTitle || track.title, description: track.description, color: track.color || '#667eea', courses: [] }));
    (localContent.courses || []).map(item => localize('courses', item, language)).forEach(course => { const track = tracks.find(entry => entry.id === course.trackId); if (track) track.courses.push({ id: course.id, title: course.title, image: image(course), summary: course.description, outcome: details(course).outcome || '', audience: details(course).audience || '', topics: details(course).topics || [] }); });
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
    if (track) track.courses.push({ id: course.id, title: course.title, image: image(course), summary: course.description, outcome: details(course).outcome || '', audience: details(course).audience || '', topics: details(course).topics || [] });
  });
  return tracks;
};

const choose = (items, defaults, map) => items?.length ? items.map(map) : defaults;
export const withManagedServices = (defaults, language = 'en') => choose(localContent.services, defaults, original => { const item = localize('services', original, language); const base = defaults.find(entry => entry.id === item.id) || {}; return { ...base, id: item.id, title: item.title, description: item.description, fullDescription: details(item).fullDescription || item.description, image: image(item), features: details(item).features || [], specifications: details(item).specifications || {}, applications: details(item).applications || [], color: item.color || base.color || '#35d0df', gradient: `linear-gradient(135deg, ${item.color || base.color || '#35d0df'}, #17243a)` }; });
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
