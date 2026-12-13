// Run npm run build:previews after adding or replacing photos. Commit the
// previews and manifest with the sources so GitHub Pages only needs Jekyll.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { groups } = require('../_data/team.json');
const { events } = require('../_data/lab_life.json');

process.chdir(path.resolve(__dirname, '..'));
const sizes = new Map([['/images/teacher/wangkaiwei.jpg', 500]]);
for (const { members } of groups) {
  for (const member of members) sizes.set(member.photo, 240);
}
for (const event of events) {
  for (const gallery of event.galleries) {
    const width = { 'single-image': 1620, 'four-images': 800 }[gallery.class] || 540;
    for (const { src } of gallery.images) sizes.set(src, Math.max(width, sizes.get(src) || 0));
  }
}
for (const file of fs.readdirSync('images/publications/featured')) {
  if (/\.(jpe?g|png)$/i.test(file)) sizes.set('/images/publications/featured/' + file, 360);
}

async function build() {
  const previews = {};
  for (const [src, width] of sizes) {
    if (!src.startsWith('/images/')) continue;
    const dest = src.replace('/images/', 'images/previews/') + '.webp';
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const animated = /\.gif$/i.test(src);
    const pipeline = sharp(src.slice(1), { animated });
    if (!animated) pipeline.autoOrient();
    const info = await pipeline.resize({ width, withoutEnlargement: true })
      .webp({ quality: src.includes('/publications/') ? 88 : 82 }).toFile(dest);
    previews[src] = { src: '/' + dest, width: info.width, height: info.pageHeight || info.height };
  }
  fs.writeFileSync('_data/previews.json', JSON.stringify(previews, null, 2) + '\n');
  console.log('Generated %d WebP previews.', Object.keys(previews).length);
}

build().catch(error => { console.error(error); process.exitCode = 1; });
