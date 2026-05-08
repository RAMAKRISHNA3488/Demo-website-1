const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/ramak/Downloads/Klanvision_frontend-master-1/Klanvision_frontend-master/src/components';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('className="hidden lg:block"')) {
    content = content.replace(/className="hidden lg:block"/g, 'className="mt-12 lg:mt-0 max-w-sm mx-auto lg:max-w-none w-full flex justify-center scale-75 lg:scale-100 origin-top"');
    fs.writeFileSync(filePath, content);
    console.log('Updated', file);
  }
});
