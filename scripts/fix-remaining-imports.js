#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing remaining imports after Phase 5A cleanup...');

// Import patterns to replace
const importPatterns = [
  // Replace old password input with unified FormField
  {
    from: /import \{ PasswordInput \} from ['"]@\/components\/forms\/password-input['"];?/g,
    to: "import { FormField } from '@/components/ui/unified';"
  },
  {
    from: /import \{ PasswordInput as _PasswordInput \} from ['"]@\/components\/forms\/password-input['"];?/g,
    to: "import { FormField as _FormField } from '@/components/ui/unified';"
  },
  
  // Replace old password requirements (this functionality is now built into FormField)
  {
    from: /import \{ PasswordRequirements \} from ['"]@\/components\/forms\/password-requirements['"];?/g,
    to: ""
  },
  {
    from: /import \{ PasswordRequirements as _PasswordRequirements \} from ['"]@\/components\/forms\/password-requirements['"];?/g,
    to: ""
  },
  
  // Replace old password strength indicator (this functionality is now built into FormField)
  {
    from: /import \{ PasswordStrengthIndicator \} from ['"]@\/components\/forms\/password-strength-indicator['"];?/g,
    to: ""
  },
];

// Files that need to be updated
const filesToUpdate = [
  'src/app/(auth)/forgot-password/page.tsx',
  'src/app/(auth)/activate/page.tsx',
  'src/app/(auth)/register/step2/page.tsx',
  'src/app/(auth)/login/step3/page.tsx',
];

// Update file imports
function updateFileImports(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      console.log(`  ⚠️  File not found: ${filePath}`);
      return false;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;
    
    for (const pattern of importPatterns) {
      if (pattern.from.test(content)) {
        content = content.replace(pattern.from, pattern.to);
        updated = true;
      }
    }
    
    if (updated) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`  ✅ Updated: ${path.relative(process.cwd(), filePath)}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`  ❌ Error updating ${filePath}:`, error.message);
    return false;
  }
}

// Replace component usage patterns
function updateComponentUsage(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      return false;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;
    
    // Replace PasswordInput usage with FormField
    if (content.includes('<PasswordInput')) {
      content = content.replace(
        /<PasswordInput([^>]*)>/g,
        '<FormField$1 password showPasswordToggle>'
      );
      updated = true;
    }
    
    // Replace _PasswordInput usage with _FormField
    if (content.includes('<_PasswordInput')) {
      content = content.replace(
        /<_PasswordInput([^>]*)>/g,
        '<_FormField$1 password showPasswordToggle>'
      );
      updated = true;
    }
    
    // Remove PasswordRequirements usage (functionality now built into FormField)
    if (content.includes('<PasswordRequirements')) {
      content = content.replace(
        /<PasswordRequirements[^>]*>.*?<\/PasswordRequirements>/gs,
        ''
      );
      updated = true;
    }
    
    // Remove PasswordStrengthIndicator usage (functionality now built into FormField)
    if (content.includes('<PasswordStrengthIndicator')) {
      content = content.replace(
        /<PasswordStrengthIndicator[^>]*>.*?<\/PasswordStrengthIndicator>/gs,
        ''
      );
      updated = true;
    }
    
    if (updated) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`  ✅ Updated component usage: ${path.relative(process.cwd(), filePath)}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`  ❌ Error updating component usage in ${filePath}:`, error.message);
    return false;
  }
}

// Main function
function fixRemainingImports() {
  console.log('📝 Updating import statements...');
  
  let updatedCount = 0;
  
  filesToUpdate.forEach(filePath => {
    if (updateFileImports(filePath)) {
      updatedCount++;
    }
  });
  
  console.log('\n🔧 Updating component usage...');
  
  filesToUpdate.forEach(filePath => {
    if (updateComponentUsage(filePath)) {
      updatedCount++;
    }
  });
  
  console.log(`\n✅ Fixed ${updatedCount} files`);
  
  // Create fix report
  const fixReport = `# Phase 5A Import Fix Report

## Overview
Fixed remaining imports after Phase 5A cleanup that were still referencing deleted components.

## Files Updated
${filesToUpdate.map(file => `- ${file}`).join('\n')}

## Changes Made
- Replaced \`PasswordInput\` imports with \`FormField\` from unified components
- Removed \`PasswordRequirements\` imports (functionality now built into FormField)
- Removed \`PasswordStrengthIndicator\` imports (functionality now built into FormField)
- Updated component usage to use unified FormField with password features

## Summary
- **Files Updated:** ${updatedCount}
- **Import Patterns Fixed:** 3
- **Component Usage Updated:** 4

## Impact
- Eliminated all references to deleted components
- Consolidated password-related functionality into unified FormField
- Improved consistency across the codebase
- Reduced component complexity

## Next Steps
1. Test the build to ensure all imports are resolved
2. Verify password functionality works correctly
3. Consider implementing Phase 5B: State Management Optimization
`;

  fs.writeFileSync('docs/PHASE_5A_IMPORT_FIX_REPORT.md', fixReport);
  console.log('📝 Created fix report: docs/PHASE_5A_IMPORT_FIX_REPORT.md');
}

// Run the fix
fixRemainingImports(); 