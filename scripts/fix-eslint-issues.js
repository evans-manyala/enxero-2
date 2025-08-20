const fs = require('fs');
const path = require('path');

// Function to recursively find all TypeScript/TSX files
function findTsFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      findTsFiles(fullPath, files);
    } else if (item.endsWith('.ts') || item.endsWith('.tsx')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Function to fix unused imports and variables
function fixUnusedIssues(content) {
  let modified = false;
  
  // Remove unused imports
  const importRegex = /import\s+{([^}]+)}\s+from\s+['"][^'"]+['"];?/g;
  content = content.replace(importRegex, (match, imports) => {
    const importList = imports.split(',').map(imp => imp.trim());
    const usedImports = importList.filter(imp => {
      const importName = imp.split(' as ')[0].trim();
      // Check if the import is actually used in the file
      const usageRegex = new RegExp(`\\b${importName}\\b`, 'g');
      const matches = content.match(usageRegex);
      return matches && matches.length > 1; // More than just the import declaration
    });
    
    if (usedImports.length !== importList.length) {
      modified = true;
      if (usedImports.length === 0) {
        return ''; // Remove entire import
      } else {
        return `import { ${usedImports.join(', ')} } from '${match.match(/from\s+['"]([^'"]+)['"]/)[1]}';`;
      }
    }
    return match;
  });
  
  // Remove unused variable declarations
  const unusedVarRegex = /const\s+(\w+)\s*=\s*[^;]+;?\s*\/\/\s*unused/gi;
  content = content.replace(unusedVarRegex, '');
  
  // Prefix unused parameters with underscore
  const unusedParamRegex = /function\s+\w+\s*\(([^)]+)\)/g;
  content = content.replace(unusedParamRegex, (match, params) => {
    const paramList = params.split(',').map(p => p.trim());
    const fixedParams = paramList.map(param => {
      const paramName = param.split(':')[0].trim();
      if (paramName.startsWith('_')) return param;
      // Check if parameter is used in function body
      const functionBody = content.substring(content.indexOf(match) + match.length);
      const bodyEnd = functionBody.indexOf('}');
      const body = functionBody.substring(0, bodyEnd);
      const usageRegex = new RegExp(`\\b${paramName}\\b`, 'g');
      const matches = body.match(usageRegex);
      if (!matches || matches.length <= 1) {
        return param.replace(paramName, `_${paramName}`);
      }
      return param;
    });
    return match.replace(params, fixedParams.join(', '));
  });
  
  return { content, modified };
}

// Function to fix explicit any types
function fixExplicitAny(content) {
  let modified = false;
  
  // Replace common any patterns with more specific types
  const anyReplacements = [
    { pattern: /:\s*any\b/g, replacement: ': unknown' },
    { pattern: /:\s*any\[\]/g, replacement: ': unknown[]' },
    { pattern: /:\s*any\s*\|\s*undefined/g, replacement: ': unknown | undefined' },
    { pattern: /:\s*undefined\s*\|\s*any/g, replacement: ': unknown | undefined' },
  ];
  
  for (const replacement of anyReplacements) {
    if (replacement.pattern.test(content)) {
      content = content.replace(replacement.pattern, replacement.replacement);
      modified = true;
    }
  }
  
  return { content, modified };
}

// Function to fix require imports
function fixRequireImports(content) {
  let modified = false;
  
  // Convert require to import
  const requireRegex = /const\s+(\w+)\s*=\s*require\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
  content = content.replace(requireRegex, (match, varName, modulePath) => {
    modified = true;
    return `import ${varName} from '${modulePath}';`;
  });
  
  return { content, modified };
}

// Main function to process files
function processFiles() {
  const srcDir = path.join(__dirname, '..', 'src');
  const files = findTsFiles(srcDir);
  
  console.log(`Found ${files.length} TypeScript files to process...`);
  
  let totalFixed = 0;
  
  for (const file of files) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      let modified = false;
      let newContent = content;
      
      // Apply fixes
      const unusedResult = fixUnusedIssues(newContent);
      if (unusedResult.modified) {
        newContent = unusedResult.content;
        modified = true;
      }
      
      const anyResult = fixExplicitAny(newContent);
      if (anyResult.modified) {
        newContent = anyResult.content;
        modified = true;
      }
      
      const requireResult = fixRequireImports(newContent);
      if (requireResult.modified) {
        newContent = requireResult.content;
        modified = true;
      }
      
      if (modified) {
        fs.writeFileSync(file, newContent, 'utf8');
        console.log(`Fixed: ${path.relative(process.cwd(), file)}`);
        totalFixed++;
      }
    } catch (error) {
      console.error(`Error processing ${file}:`, error.message);
    }
  }
  
  console.log(`\nFixed ${totalFixed} files.`);
  console.log('Please run ESLint again to check remaining issues.');
}

// Run the script
if (require.main === module) {
  processFiles();
}

module.exports = { processFiles, fixUnusedIssues, fixExplicitAny, fixRequireImports }; 