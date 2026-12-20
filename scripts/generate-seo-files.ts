import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {generateRobotsTxt, generateSitemapXml, getSitemapEntries} from '../src/utils/sitemap';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, {recursive: true});
}

const entries = getSitemapEntries();
const sitemapXml = generateSitemapXml();
const robotsTxt = generateRobotsTxt();

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');

console.log(
  `Generated public/sitemap.xml (${entries.length} URLs) and public/robots.txt for https://www.craveandcook.online`,
);
