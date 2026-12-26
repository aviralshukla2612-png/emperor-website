const fs = require('fs');
const s = fs.readFileSync('d:/emperor ss/BotDeck home page (1).html', 'utf8');
const m = s.match(/<script type="__bundler\/template">([\s\S]*?)<\/script>/);
const t = JSON.parse(m[1].trim());

// Extract all string literals or JSX text > 15 chars
const strings = new Set();
const regex = /["'`]([A-Za-z0-9][^"'`\n<>]{14,180})["'`]/g;
let match;
while ((match = regex.exec(t)) !== null) {
  const str = match[1].trim();
  if (!str.includes('http') && !str.includes('rgba') && !str.includes('cubic-bezier') && !str.includes('px') && !str.includes('assets/') && !str.includes('M1') && !str.includes('var(')) {
    strings.add(str);
  }
}

// Also extract JSX text between > and <
const jsxRegex = />([^<>{}\n]{12,200})</g;
while ((match = jsxRegex.exec(t)) !== null) {
  const str = match[1].trim();
  if (str && !str.startsWith('//') && !str.includes('function(')) {
    strings.add(str);
  }
}

console.log('Total unique strings:', strings.size);
for (const str of strings) {
  console.log('---', str);
}
