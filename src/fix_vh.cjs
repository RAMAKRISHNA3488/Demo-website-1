const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/ramak/Downloads/Klanvision_frontend-master-1/Klanvision_frontend-master/src/components';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

let totalFixed = 0;

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Replace minHeight: '100vh' with minHeight: '800px'
  content = content.replace(/minHeight:\s*'100vh'/g, "minHeight: '800px'");
  // Replace height: '100vh' with minHeight: '800px'
  content = content.replace(/height:\s*'100vh'/g, "minHeight: '800px'");
  
  // also handle 100svh if any remain
  content = content.replace(/minHeight:\s*'100svh'/g, "minHeight: '800px'");
  content = content.replace(/height:\s*'100svh'/g, "minHeight: '800px'");

  if (content !== original) {
    fs.writeFileSync(filePath, content);
    totalFixed++;
    console.log('Fixed 100vh issue in', file);
  }
});
console.log('Fixed', totalFixed, 'files.');
