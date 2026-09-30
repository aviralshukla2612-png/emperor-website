const https = require('https');
const fs = require('fs');

https.get('https://www.topsinfosolutions.com/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const cleanText = data.replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '')
                          .replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, '')
                          .replace(/<[^>]+>/g, ' ')
                          .replace(/\s+/g, ' ');
    
    // Find all links
    const matches = data.match(/href=["'](https:\/\/www\.topsinfosolutions\.com\/[^"']+)["']/g) || [];
    const urls = Array.from(new Set(matches.map(m => m.replace(/href=["']/, '').replace(/["']$/, ''))))
      .filter(u => !u.includes('/wp-content') && !u.includes('#') && !u.includes('feed'));
    
    console.log("Found", urls.length, "unique page links");
    console.log("\nServices & Solutions list:\n" + urls.join('\n'));
  });
});
