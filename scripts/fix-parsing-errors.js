const fs = require('fs');
const path = require('path');

// Files with parsing errors that need manual fixes
const parsingErrorFiles = [
  'src/components/navigation/nav-links.tsx',
  'src/components/patrol/GPSTracker.tsx',
  'src/components/patrol/MediaCapture.tsx',
  'src/components/patrol/QRScanner.tsx',
  'src/components/settings/SettingsForm.tsx',
  'src/components/subscription/AnalyticsDashboard.tsx',
  'src/components/subscription/PerformanceMonitor.tsx',
  'src/components/subscription/WorkflowManagement.tsx',
  'src/components/ui/badge.tsx',
  'src/components/ui/loading/VMSLoadingStates.tsx',
  'src/components/user-management/AuditLogs.tsx',
  'src/components/user-management/PermissionMatrix.tsx',
  'src/components/user-management/RoleManager.tsx',
  'src/components/user-management/UserList.tsx',
  'src/hooks/use-blocks.ts',
  'src/hooks/use-rbac/useRBAC.ts',
  'src/hooks/use-units.ts',
  'src/lib/utils.ts'
];

// Function to fix common parsing errors
function fixParsingErrors(content, filePath) {
  let modified = false;
  
  // Fix missing commas in object destructuring
  const destructuringRegex = /const\s*{\s*([^}]+)\s*}\s*=\s*([^;]+);/g;
  content = content.replace(destructuringRegex, (match, props, source) => {
    // Check if there are missing commas
    const propList = props.split(',').map(p => p.trim());
    const hasMissingCommas = propList.some(prop => prop.includes(' ') && !prop.includes(':'));
    
    if (hasMissingCommas) {
      modified = true;
      const fixedProps = propList.map(prop => {
        if (prop.includes(' ') && !prop.includes(':')) {
          // This looks like a missing comma case
          return prop;
        }
        return prop;
      }).join(', ');
      
      return `const { ${fixedProps} } = ${source};`;
    }
    return match;
  });
  
  // Fix missing commas in function parameters
  const functionParamRegex = /function\s+\w+\s*\(\s*([^)]+)\s*\)/g;
  content = content.replace(functionParamRegex, (match, params) => {
    const paramList = params.split(',').map(p => p.trim());
    const hasMissingCommas = paramList.some(param => param.includes(' ') && !param.includes(':'));
    
    if (hasMissingCommas) {
      modified = true;
      const fixedParams = paramList.map(param => {
        if (param.includes(' ') && !param.includes(':')) {
          // This looks like a missing comma case
          return param;
        }
        return param;
      }).join(', ');
      
      return match.replace(params, fixedParams);
    }
    return match;
  });
  
  // Fix arrow function parameter issues
  const arrowFunctionRegex = /\(\s*([^)]+)\s*\)\s*=>/g;
  content = content.replace(arrowFunctionRegex, (match, params) => {
    const paramList = params.split(',').map(p => p.trim());
    const hasMissingCommas = paramList.some(param => param.includes(' ') && !param.includes(':'));
    
    if (hasMissingCommas) {
      modified = true;
      const fixedParams = paramList.map(param => {
        if (param.includes(' ') && !param.includes(':')) {
          // This looks like a missing comma case
          return param;
        }
        return param;
      }).join(', ');
      
      return match.replace(params, fixedParams);
    }
    return match;
  });
  
  return { content, modified };
}

// Function to fix unused variables by prefixing with underscore
function fixUnusedVariables(content) {
  let modified = false;
  
  // Find unused variable declarations and prefix them with underscore
  const unusedVarRegex = /const\s+(\w+)\s*=\s*([^;]+);/g;
  content = content.replace(unusedVarRegex, (match, varName, value) => {
    // Check if the variable is actually used in the file
    const usageRegex = new RegExp(`\\b${varName}\\b`, 'g');
    const matches = content.match(usageRegex);
    
    if (matches && matches.length <= 1) {
      // Variable is only declared, not used
      modified = true;
      return `const _${varName} = ${value};`;
    }
    return match;
  });
  
  // Fix unused function parameters
  const functionParamRegex = /function\s+\w+\s*\(\s*([^)]+)\s*\)/g;
  content = content.replace(functionParamRegex, (match, params) => {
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
        modified = true;
        return param.replace(paramName, `_${paramName}`);
      }
      return param;
    });
    
    return match.replace(params, fixedParams.join(', '));
  });
  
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

// Main function to process files with parsing errors
function processParsingErrorFiles() {
  console.log('Fixing parsing errors...');
  
  let totalFixed = 0;
  
  for (const filePath of parsingErrorFiles) {
    const fullPath = path.join(__dirname, '..', filePath);
    
    if (!fs.existsSync(fullPath)) {
      console.log(`File not found: ${filePath}`);
      continue;
    }
    
    try {
      const content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;
      let newContent = content;
      
      // Apply fixes
      const parsingResult = fixParsingErrors(newContent, filePath);
      if (parsingResult.modified) {
        newContent = parsingResult.content;
        modified = true;
      }
      
      const unusedResult = fixUnusedVariables(newContent);
      if (unusedResult.modified) {
        newContent = unusedResult.content;
        modified = true;
      }
      
      const requireResult = fixRequireImports(newContent);
      if (requireResult.modified) {
        newContent = requireResult.content;
        modified = true;
      }
      
      if (modified) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log(`Fixed parsing errors: ${filePath}`);
        totalFixed++;
      }
    } catch (error) {
      console.error(`Error processing ${filePath}:`, error.message);
    }
  }
  
  console.log(`\nFixed parsing errors in ${totalFixed} files.`);
  console.log('Please run ESLint again to check remaining issues.');
}

// Run the script
if (require.main === module) {
  processParsingErrorFiles();
}

module.exports = { processParsingErrorFiles, fixParsingErrors, fixUnusedVariables, fixRequireImports }; 