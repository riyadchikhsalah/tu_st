const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

const jsFiles = ['js/app.js', 'js/checkout.js', 'js/store.js'];
const idRegex = /document\.getElementById\(['"]([^'"]+)['"]\)/g;

const searchedIds = new Set();
for (const file of jsFiles) {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = idRegex.exec(content)) !== null) {
    searchedIds.add(match[1]);
  }
}

// Find all IDs in HTML
const htmlIdRegex = /\sid=['"]([^'"]+)['"]/g;
const htmlIds = new Set();
const duplicateIds = [];
let m;
while ((m = htmlIdRegex.exec(indexHtml)) !== null) {
  if (htmlIds.has(m[1])) {
    duplicateIds.push(m[1]);
  }
  htmlIds.add(m[1]);
}

console.log('Duplicate IDs in HTML:', duplicateIds);

const missingInHtml = [];
for (const id of searchedIds) {
  if (!htmlIds.has(id)) {
    missingInHtml.push(id);
  }
}
console.log('IDs searched in JS but missing in HTML:', missingInHtml);

