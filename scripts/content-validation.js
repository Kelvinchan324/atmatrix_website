const fs = require('fs');
const path = require('path');

const REQUIRED_TYPES = ['tracks', 'courses', 'services', 'rnd', 'news'];
const ACADEMIC_LEVELS = new Set(['Foundation', 'Explorer', 'Advanced', 'Advanced capstone', 'Foundation–Explorer', 'Explorer–Advanced']);

const isText = value => typeof value === 'string' && value.trim().length > 0;

function assetFileFor(image, publicDir) {
  if (!isText(image)) return null;
  const clean = image.trim().replace(/^\.\//, '/').split(/[?#]/)[0];
  if (!clean.startsWith('/assets/')) return null;
  const resolved = path.resolve(publicDir, clean.slice(1));
  const root = path.resolve(publicDir) + path.sep;
  return resolved.startsWith(root) ? resolved : null;
}

function validateContent(data, options = {}) {
  const errors = [];
  const warnings = [];
  const publicDir = options.publicDir || path.resolve(__dirname, '..', 'public');
  const checkFiles = Boolean(options.checkFiles);

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { errors: ['The content database must be a JSON object.'], warnings };
  }

  for (const type of REQUIRED_TYPES) {
    if (!Array.isArray(data[type])) errors.push(`Missing required array: ${type}.`);
  }
  if (errors.length) return { errors, warnings };

  for (const type of REQUIRED_TYPES) {
    const sectionIds = new Set();
    data[type].forEach((item, index) => {
      const label = `${type}[${index}]`;
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        errors.push(`${label} must be an object.`);
        return;
      }
      if (!isText(item.id)) errors.push(`${label} needs a non-empty id.`);
      if (!isText(item.title)) errors.push(`${label} needs a title.`);
      if (!isText(item.description)) errors.push(`${label} needs a short description.`);

      if (isText(item.id)) {
        if (sectionIds.has(item.id)) errors.push(`${type} contains duplicate id "${item.id}".`);
        sectionIds.add(item.id);
      }

      if (type !== 'tracks') {
        if (!isText(item.image)) warnings.push(`${label} has no image.`);
        else {
          const assetFile = assetFileFor(item.image, publicDir);
          if (!assetFile) errors.push(`${label} image must be inside /assets/.`);
          else if (checkFiles && !fs.existsSync(assetFile)) errors.push(`${label} image file does not exist: ${item.image}.`);
        }
      }

      if (item.color && !/^#[0-9a-f]{6}$/i.test(item.color)) {
        errors.push(`${label} colour must use six-digit hex format, for example #35d0df.`);
      }
    });
  }

  const trackIds = new Set(data.tracks.map(track => track.id));
  data.courses.forEach((course, index) => {
    if (!isText(course.trackId)) errors.push(`courses[${index}] needs a trackId.`);
    else if (!trackIds.has(course.trackId)) errors.push(`Course "${course.title || course.id}" refers to missing track "${course.trackId}".`);
    if (!isText(course.details?.academicLevel)) errors.push(`Course "${course.title || course.id}" needs an academic level.`);
    else if (!ACADEMIC_LEVELS.has(course.details.academicLevel)) errors.push(`Course "${course.title || course.id}" has unsupported academic level "${course.details.academicLevel}".`);
    if (!isText(course.details?.targetAge)) warnings.push(`Course "${course.title || course.id}" has no target age.`);
    if (!isText(course.details?.schoolForm)) warnings.push(`Course "${course.title || course.id}" has no school form.`);
  });

  data.news.forEach((item, index) => {
    if (!isText(item.date)) warnings.push(`news[${index}] has no public date.`);
    if (!isText(item.category)) warnings.push(`news[${index}] has no category.`);
    if (!isText(item.details?.body)) warnings.push(`news[${index}] has no full article body.`);
    if (!isText(item.details?.alt)) warnings.push(`news[${index}] has no accessible image description.`);
  });

  return { errors, warnings };
}

function assertValidContent(data, options = {}) {
  const result = validateContent(data, options);
  if (result.errors.length) {
    throw new Error(`Content validation failed:\n- ${result.errors.join('\n- ')}`);
  }
  return result;
}

module.exports = { REQUIRED_TYPES, assetFileFor, validateContent, assertValidContent };
