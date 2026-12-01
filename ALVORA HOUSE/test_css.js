const fs = require('fs');

const cssFiles = ['css/style.css', 'css/components.css', 'css/responsive.css'];

for (const f of cssFiles) {
  const content = fs.readFileSync(f, 'utf8');
  let openCount = 0;
  let line = 1;
  for (let i = 0; i < content.length; i++) {
    if (content[i] === '\n') line++;
    if (content[i] === '{') openCount++;
    if (content[i] === '}') {
      openCount--;
      if (openCount < 0) {
        console.error(`Unmatched closing brace in ${f} at line ${line}`);
      }
    }
  }
  if (openCount !== 0) {
    console.error(`Unbalanced braces in ${f}: open count is ${openCount}`);
  } else {
    console.log(`✓ ${f} braces are perfectly balanced!`);
  }
}

