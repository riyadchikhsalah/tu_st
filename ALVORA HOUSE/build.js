// ALVORA House - Standalone Bundle Generator
// Combines modules into a single zero-dependency browser script that runs seamlessly
// on both HTTP servers (localhost/production) and direct local file:// execution.

const fs = require('fs');
const path = require('path');

function createBundle() {
  const dataContent = fs.readFileSync(path.join(__dirname, 'js/data.js'), 'utf8')
    .replace(/export\s+const\s+/g, 'const ')
    .replace(/export\s+/g, '');

  const storeContent = fs.readFileSync(path.join(__dirname, 'js/store.js'), 'utf8')
    .replace(/import\s+[^;]+;/g, '')
    .replace(/export\s+const\s+store/g, 'const store')
    .replace(/export\s+/g, '');

  const checkoutContent = fs.readFileSync(path.join(__dirname, 'js/checkout.js'), 'utf8')
    .replace(/import\s+[^;]+;/g, '')
    .replace(/export\s+class\s+CheckoutDrawer/g, 'class CheckoutDrawer')
    .replace(/export\s+/g, '');

  const appContent = fs.readFileSync(path.join(__dirname, 'js/app.js'), 'utf8')
    .replace(/import\s+[^;]+;/g, '')
    .replace(/export\s+/g, '');

  const bundle = `/**
 * ALVORA HOUSE - Luxury E-Commerce Web Application
 * Standalone Production & Offline Bundle
 * Specialized in Furniture, Women's Fashion & Girls' Dresses
 */
(function() {
  'use strict';

  // --- DATA STORE ---
  ${dataContent}

  // --- STATE STORE ---
  ${storeContent}

  // --- CHECKOUT & WHATSAPP ENGINE ---
  ${checkoutContent}

  // --- APPLICATION CONTROLLER ---
  ${appContent}

  // Expose to window for debugging & extensibility
  window.ALVORA = {
    config: STORE_CONFIG,
    products: PRODUCTS,
    wilayas: WILAYAS,
    store: store
  };
})();
`;

  fs.writeFileSync(path.join(__dirname, 'js/bundle.js'), bundle, 'utf8');
  console.log('✓ Successfully generated js/bundle.js');
}

createBundle();

