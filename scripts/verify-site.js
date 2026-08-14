const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { validateContent } = require('./content-validation');

const root = path.resolve(__dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const exists = relative => fs.existsSync(path.join(root, relative));
const errors = [];
const warnings = [];

function requireFile(relative) {
  if (!exists(relative)) errors.push(`Required file is missing: ${relative}`);
}

let content;
try {
  content = JSON.parse(read('src/content/content.json'));
  const result = validateContent(content, { checkFiles: true, publicDir: path.join(root, 'public') });
  errors.push(...result.errors);
  warnings.push(...result.warnings);
} catch (error) {
  errors.push(`Could not parse the content database: ${error.message}`);
}

try {
  const source = read('src/content/zhHantContent.js')
    .replace(/const\s+zhHantContent\s*=\s*/, 'module.exports = ')
    .replace(/export\s+default\s+zhHantContent\s*;?/, '');
  const sandbox = { module: { exports: {} } };
  vm.runInNewContext(source, sandbox, { filename: 'zhHantContent.js', timeout: 1000 });
  const translations = sandbox.module.exports;
  for (const type of ['tracks', 'courses', 'services', 'rnd', 'news']) {
    if (!translations[type] || typeof translations[type] !== 'object') {
      warnings.push(`Traditional Chinese translations have no ${type} section.`);
      continue;
    }
    for (const item of content?.[type] || []) {
      if (!translations[type][item.id]) warnings.push(`${type} item "${item.title}" has no Traditional Chinese translation for id "${item.id}".`);
    }
  }
} catch (error) {
  errors.push(`Could not validate Traditional Chinese content: ${error.message}`);
}

['public/robots.txt', 'public/sitemap.xml', 'public/_redirects', 'netlify.toml'].forEach(requireFile);

try {
  const app = read('src/App.js');
  const seo = read('src/components/SEO/SEO.js');
  const sitemap = read('public/sitemap.xml');
  const publicRoutes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
    .map(match => match[1])
    .filter(route => route !== '*' && route !== '/admin' && route !== '/about-us');

  for (const route of publicRoutes) {
    const url = `https://atmatrix-studio.com${route === '/' ? '/' : route}`;
    if (!sitemap.includes(`<loc>${url}</loc>`)) errors.push(`Sitemap is missing public route: ${route}`);
    if (!seo.includes(`'${route}'`)) errors.push(`SEO metadata is missing public route: ${route}`);
  }
} catch (error) {
  errors.push(`Could not compare routes, sitemap and SEO metadata: ${error.message}`);
}

try {
  const robots = read('public/robots.txt');
  if (!robots.includes('Sitemap: https://atmatrix-studio.com/sitemap.xml')) errors.push('robots.txt does not point to the production sitemap.');
  const redirects = read('public/_redirects').trim();
  if (!/^\/about-us\s+\/contact-us\s+301$/m.test(redirects)) errors.push('public/_redirects is missing the canonical About-to-Contact redirect.');
  if (!/^\/admin\s+\/\s+301$/m.test(redirects)) errors.push('public/_redirects is missing the production admin redirect.');
  if (!/^\/\*\s+\/index\.html\s+200$/m.test(redirects)) errors.push('public/_redirects is missing the Netlify single-page fallback.');
  const netlify = read('netlify.toml');
  if (!/publish\s*=\s*"build"/.test(netlify)) errors.push('netlify.toml must publish the build directory.');
  if (!/command\s*=\s*"npm run build"/.test(netlify)) errors.push('netlify.toml must use npm run build.');
} catch (error) {
  errors.push(`Could not validate deployment configuration: ${error.message}`);
}

try {
  const html = read('public/index.html');
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) errors.push('public/index.html has no JSON-LD structured data block.');
  else JSON.parse(match[1]);
} catch (error) {
  errors.push(`JSON-LD structured data is invalid: ${error.message}`);
}

try {
  const adminServer = read('scripts/local-admin-server.js');
  if (adminServer.includes('admin123')) errors.push('The local admin server must not contain the old default password.');
  if (!adminServer.includes('password.length < 12')) errors.push('The local admin server must enforce the documented minimum password length.');
} catch (error) {
  errors.push(`Could not validate local admin security settings: ${error.message}`);
}

if (warnings.length) {
  console.warn('Website validation warnings:');
  warnings.forEach(message => console.warn(`- ${message}`));
}

if (errors.length) {
  console.error('Website validation failed:');
  errors.forEach(message => console.error(`- ${message}`));
  process.exit(1);
}

console.log(`Website validation passed (${content?.tracks?.length || 0} tracks, ${content?.courses?.length || 0} courses, ${content?.services?.length || 0} services, ${content?.rnd?.length || 0} R&D projects, ${content?.news?.length || 0} news items).`);
