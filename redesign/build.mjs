// שימוש (מהשורש של הריפו, על הענף visual-redesign):
//   git fetch origin
//   node redesign/build.mjs          -> יוצר redesign/index.html (תצוגה מקדימה, noindex)
//   node redesign/build.mjs --live   -> יוצר public/index.html + public/assets (לקראת העלאה לאוויר)
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, cpSync, mkdirSync } from 'node:fs';

const live = process.argv.includes('--live');
const src = execSync('git show origin/cloudflare-d1-migration:public/index.html', { encoding: 'utf8', maxBuffer: 50e6 });

const script = src.match(/<script>\s*AOS\.init[\s\S]*?<\/script>/)?.[0];
const ld = src.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/)?.[0] ?? '';
if (!script) throw new Error('לא נמצא בלוק הסקריפט הראשי בקובץ המקור');

// פונקציות במקום מחרוזות, כדי שסימני $ בתוך הקוד לא יפורשו כתבניות החלפה
let html = readFileSync('redesign/template.html', 'utf8')
  .replace('<!--APP_SCRIPT-->', () => script)
  .replace('<!--LDJSON-->', () => ld);

if (live) {
  html = html
    .replace('noindex,nofollow', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1')
    .replace(/<div class="draft-tag">[\s\S]*?<\/div>\n?/, '');
}

// בדיקת תאימות ל-Worker: אלה המחרוזות ש-src/index.js מחליף בעת רינדור (SEO, כרטיסים, דף מוצר ישיר).
// אם אחת חסרה, ה-Worker ימשיך לעבוד אך יאבד את ההחלפה בשקט, ולכן עוצרים כאן.
const anchors = [
  '<!-- SSR_PRODUCTS -->', '<!-- /SSR_PRODUCTS -->', '<!-- SSR_TESTIMONIALS -->', '<!-- /SSR_TESTIMONIALS -->',
  '<h3 id="modal-title" class="modal-product-title"></h3>',
  '<span id="modal-price" class="modal-price-pill text-xl"></span>',
  '<p id="modal-description" class="modal-description text-gray-600 mb-2"></p>',
  '<img id="modal-main-image" class="modal-image cursor-zoom-in" src="" alt="תצוגת מוצר">',
  '<meta name="description" content="', '<meta property="og:title" content="', '<meta property="og:description" content="',
  '<meta property="og:url" content="', '<meta property="og:image" content="', '<meta name="twitter:image" content="',
  '<link rel="canonical" href="', '</head>', '<title>'
];
const missing = anchors.filter((a) => !html.includes(a));
if (missing.length) throw new Error('חסרות עוגנים שה-Worker מסתמך עליהם:\n' + missing.join('\n'));

const out = live ? 'public/index.html' : 'redesign/index.html';
writeFileSync(out, html);
console.log('נכתב:', out, `(${(html.length / 1024).toFixed(1)}KB)`);

if (live) {
  // נכסי העיצוב נטענים בנתיב יחסי assets/..., לכן מעתיקים אותם לצד index.html הפעיל.
  // קובץ ה-PNG הכבד של מרקם הנייר (2.6MB) לא נדרש: האתר משתמש ב-paper-texture.svg.
  // גופן הכותרות נשמר בשורש public כדי שכתובת ה-CSS היחסית תעבוד גם באתר הפעיל.
  cpSync('redesign/ELDARG__.TTF', 'public/ELDARG__.TTF');
  mkdirSync('public/assets', { recursive: true });
  cpSync('redesign/assets', 'public/assets', {
    recursive: true,
    filter: (f) => !f.endsWith('paper-texture-plain-white-1024.png')
  });
  console.log('הועתקו נכסים אל public/assets');
}
