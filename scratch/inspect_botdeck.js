const fs = require('fs');
const s = fs.readFileSync('d:/emperor ss/BotDeck home page (1).html', 'utf8');
const m = s.match(/<script type="__bundler\/template">([\s\S]*?)<\/script>/);
const t = JSON.parse(m[1].trim());
console.log('In template:', t.indexOf('They pay'));
if (t.indexOf('They pay') === -1) {
  const manifestMatch = s.match(/<script type="__bundler\/manifest">([\s\S]*?)<\/script>/);
  const manifest = JSON.parse(manifestMatch[1].trim());
  for (const [k, v] of Object.entries(manifest)) {
    if (v.mime && (v.mime.includes('javascript') || v.mime.includes('text'))) {
      console.log('Manifest text/js:', k, v.mime, 'compressed:', v.compressed, 'len:', v.data.length);
    }
  }
}
