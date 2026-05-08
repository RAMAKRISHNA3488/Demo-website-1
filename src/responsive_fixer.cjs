const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/ramak/Downloads/Klanvision_frontend-master-1/Klanvision_frontend-master/src/components';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

let totalFixed = 0;

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Convert width: X, height: X
  content = content.replace(/style={{([^}]*)width:\s*(\d+),\s*height:\s*\2([^}]*)}}/g, (match, before, size, after) => {
    return `className="w-full max-w-[${size}px] aspect-square" style={{${before}${after}}}`.replace(/style={{,\s*/, 'style={{').replace(/,\s*}}/, '}}').replace(/style={{}}/, '');
  });

  // Convert width: X (for large widths > 100)
  content = content.replace(/style={{([^}]*)width:\s*(\d+)([^}]*)}}/g, (match, before, size, after) => {
    if (parseInt(size) > 100) {
       return `className="w-full max-w-[${size}px]" style={{${before}${after}}}`.replace(/style={{,\s*/, 'style={{').replace(/,\s*}}/, '}}').replace(/style={{}}/, '');
    }
    return match;
  });

  if (content !== original) {
    // Merge duplicated classNames
    content = content.replace(/className="([^"]+)"\s+className="([^"]+)"/g, 'className="$1 $2"');
    fs.writeFileSync(filePath, content);
    totalFixed++;
    console.log('Optimized responsive widths in', file);
  }
});
console.log('Fixed', totalFixed, 'files.');
