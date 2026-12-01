const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

const hrefRegex = /href=["']([^"']+)["']/g;
const links = [];
let m;
while ((m = hrefRegex.exec(indexHtml)) !== null) {
  links.push(m[1]);
}

console.log('Total links found:', links.length);
const internalHashes = links.filter(l => l.startsWith('#'));
console.log('Internal hash links:', [...new Set(internalHashes)]);

// Check if targets exist for internal hashes
const hashTargets = [...new Set(internalHashes)].map(h => h.substring(1));
const missingTargets = [];
for (const target of hashTargets) {
  if (target === '' || target === 'cart' || target === 'checkout') continue;
  const idRegex = new RegExp(`id=["']${target}["']`);
  const nameRegex = new RegExp(`name=["']${target}["']`);
  if (!idRegex.test(indexHtml) && !nameRegex.test(indexHtml)) {
    missingTargets.push(target);
  }
}

console.log('Missing hash targets:', missingTargets);

