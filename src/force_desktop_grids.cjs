const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/ramak/Downloads/Klanvision_frontend-master-1/Klanvision_frontend-master/src/components';

const policyFiles = [
  'TermsPage.tsx',
  'ServicePolicyPage.tsx',
  'PrivacyPolicyPage.tsx',
  'RefundPolicyPage.tsx',
  'FAQPage.tsx',
  'Footer.tsx'
];

policyFiles.forEach(file => {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Force strict desktop grids (3 columns instead of auto-fit)
  content = content.replace(/gridTemplateColumns:\s*'repeat\(auto-fit,\s*minmax\(\d+px,\s*1fr\)\)'/g, "gridTemplateColumns: 'repeat(3, 1fr)'");

  // In Footer.tsx, disable the media queries that stack the grids
  if (file === 'Footer.tsx') {
    content = content.replace(/@media\s*\(max-width:\s*1024px\)\s*\{\s*\.footer-grid\s*\{\s*grid-template-columns:[^}]+}\s*}/g, '');
    content = content.replace(/@media\s*\(max-width:\s*640px\)\s*\{\s*\.footer-grid\s*\{\s*grid-template-columns:[^}]+}\s*}/g, '');
    content = content.replace(/@media\s*\(max-width:\s*480px\)\s*\{\s*\.footer-bottom\s*\{\s*flex-direction:[^}]+}\s*}/g, '');
    
    // Always show the link-dot on smaller screens if they want it exactly like laptop
    // The easiest way is to let it be. If the viewport is forced to 1280px, it works fine.
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content);
    console.log('Forced strict desktop layout in', file);
  }
});
