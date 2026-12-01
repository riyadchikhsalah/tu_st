const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Basic void tags in HTML5
const voidTags = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 
  'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

const tagRegex = /<\/?([a-zA-Z0-9\-]+)(?:\s+[^>]*)?>/g;
let match;
const stack = [];
let line = 1;
let lastIndex = 0;

while ((match = tagRegex.exec(html)) !== null) {
  const fullTag = match[0];
  const tagName = match[1].toLowerCase();
  const isClosing = fullTag.startsWith('</');
  const isSelfClosing = fullTag.endsWith('/>') || voidTags.has(tagName);

  if (isClosing) {
    if (stack.length === 0) {
      console.error(`Unexpected closing tag </${tagName}> at match index ${match.index}`);
    } else {
      const top = stack.pop();
      if (top.name !== tagName) {
        console.error(`Mismatched closing tag </${tagName}>, expected </${top.name}> (opened around index ${top.index})`);
      }
    }
  } else if (!isSelfClosing) {
    stack.push({ name: tagName, index: match.index });
  }
}

if (stack.length > 0) {
  console.error('Unclosed tags remaining on stack:', stack.map(s => s.name));
} else {
  console.log('✓ HTML tags are properly balanced and closed!');
}

