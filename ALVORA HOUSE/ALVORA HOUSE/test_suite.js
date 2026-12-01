const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const appJs = fs.readFileSync('js/app.js', 'utf8');
const checkoutJs = fs.readFileSync('js/checkout.js', 'utf8');
const storeJs = fs.readFileSync('js/store.js', 'utf8');

console.log('--- Checking btn-order-now in index.html ---');
const btnRegex = /class="[^"]*btn-order-now[^"]*"[^>]*>/g;
let match;
while ((match = btnRegex.exec(indexHtml)) !== null) {
  console.log('Found:', match[0]);
}

console.log('--- Checking event listeners in appJs ---');
if (appJs.includes("grid.querySelectorAll('.btn-order-now')")) {
  console.log('WARNING: btn-order-now is scoped only to grid!');
}

