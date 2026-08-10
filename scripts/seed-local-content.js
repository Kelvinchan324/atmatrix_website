const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');

function arrayFrom(file, marker) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const start = source.indexOf('[', source.indexOf(marker));
  let depth = 0, quote = '', escaped = false;
  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    if (quote) { if (escaped) escaped = false; else if (char === '\\') escaped = true; else if (char === quote) quote = ''; continue; }
    if (char === "'" || char === '"' || char === '`') { quote = char; continue; }
    if (char === '[') depth += 1;
    if (char === ']' && --depth === 0) {
      const text = source.slice(start, i + 1).replace(/icon:\s*<[^>]+>,?/g, 'icon: null,');
      return vm.runInNewContext(`(${text})`);
    }
  }
  throw new Error(`Could not read ${marker}`);
}

const tracks = arrayFrom('src/pages/SteamCourses/SteamCourses.js', 'export const tracks');
const services = arrayFrom('src/pages/Services/Services.js', 'const services');
const rnd = arrayFrom('src/pages/RnD/RnD.js', 'const rndProjects');
const news = arrayFrom('src/pages/News/News.js', 'export const newsArticles');
const output = {
  tracks: tracks.map(({ courses, number, shortTitle, ...track }) => ({ ...track, details: { shortTitle } })),
  courses: tracks.flatMap(track => track.courses.map((course, index) => ({ id: `${track.id}-course-${index + 1}`, title: course.title, description: course.summary, image: course.image, trackId: track.id, details: { outcome: course.outcome, audience: course.audience, topics: course.topics } }))),
  services: services.map(({ fullDescription, features, specifications, applications, gradient, icon, ...item }) => ({ ...item, details: { fullDescription, features, specifications, applications } })),
  rnd: rnd.map(({ icon, ...item }) => ({ ...item, details: {} })),
  news: news.map(({ excerpt, body, alt, ...item }) => ({ ...item, description: excerpt, details: { body, alt } })),
  deleted: { tracks: [], courses: [], services: [], rnd: [], news: [] }
};
fs.writeFileSync(path.join(root, 'src/content/content.json'), JSON.stringify(output, null, 2) + '\n');
console.log('Current website content imported into src/content/content.json');
