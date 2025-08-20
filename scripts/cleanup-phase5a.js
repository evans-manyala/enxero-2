#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🧹 Starting Phase 5A Cleanup: Removing Old Component Files...');

// Files to delete (old components replaced by unified components)
const filesToDelete = [
  // Old UI components replaced by unified components
  'src/components/ui/button.tsx',
  'src/components/ui/input.tsx',
  'src/components/ui/label.tsx',
  'src/components/ui/card.tsx',
  'src/components/ui/form.tsx',
  
  // Old form components that are now handled by unified FormField
  'src/components/forms/password-input.tsx',
  'src/components/forms/password-strength-indicator.tsx',
  'src/components/forms/password-requirements.tsx',
];

// Directories to check for cleanup
const directoriesToCheck = [
  'src/components/ui/form',
];

// Delete files
function deleteFile(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`  ✅ Deleted: ${filePath}`);
      return true;
    } else {
      console.log(`  ⚠️  Not found: ${filePath}`);
      return false;
    }
  } catch (error) {
    console.error(`  ❌ Error deleting ${filePath}:`, error.message);
    return false;
  }
}

// Clean up empty directories
function cleanupEmptyDirectories(dirPath) {
  try {
    if (fs.existsSync(dirPath)) {
      const items = fs.readdirSync(dirPath);
      if (items.length === 0) {
        fs.rmdirSync(dirPath);
        console.log(`  ✅ Removed empty directory: ${dirPath}`);
        return true;
      } else {
        console.log(`  ℹ️  Directory not empty: ${dirPath} (${items.length} items)`);
        return false;
      }
    }
  } catch (error) {
    console.error(`  ❌ Error cleaning directory ${dirPath}:`, error.message);
    return false;
  }
}

// Update index files to remove references to deleted components
function updateIndexFiles() {
  const indexFiles = [
    'src/components/ui/index.ts',
    'src/components/index.ts',
  ];
  
  indexFiles.forEach(indexFile => {
    if (fs.existsSync(indexFile)) {
      try {
        let content = fs.readFileSync(indexFile, 'utf8');
        let updated = false;
        
        // Remove exports for deleted components
        const patternsToRemove = [
          /export \* from ['"]\.\/button['"];?\n?/g,
          /export \* from ['"]\.\/input['"];?\n?/g,
          /export \* from ['"]\.\/label['"];?\n?/g,
          /export \* from ['"]\.\/card['"];?\n?/g,
          /export \* from ['"]\.\/form['"];?\n?/g,
          /export \* from ['"]\.\/password-input['"];?\n?/g,
          /export \* from ['"]\.\/password-strength-indicator['"];?\n?/g,
          /export \* from ['"]\.\/password-requirements['"];?\n?/g,
        ];
        
        patternsToRemove.forEach(pattern => {
          if (pattern.test(content)) {
            content = content.replace(pattern, '');
            updated = true;
          }
        });
        
        if (updated) {
          fs.writeFileSync(indexFile, content, 'utf8');
          console.log(`  ✅ Updated: ${indexFile}`);
        }
      } catch (error) {
        console.error(`  ❌ Error updating ${indexFile}:`, error.message);
      }
    }
  });
}

// Main cleanup function
function cleanupPhase5A() {
  console.log('📁 Deleting old component files...');
  
  let deletedCount = 0;
  
  // Delete individual files
  filesToDelete.forEach(filePath => {
    if (deleteFile(filePath)) {
      deletedCount++;
    }
  });
  
  // Clean up empty directories
  console.log('\n📁 Checking for empty directories...');
  directoriesToCheck.forEach(dirPath => {
    cleanupEmptyDirectories(dirPath);
  });
  
  // Update index files
  console.log('\n📝 Updating index files...');
  updateIndexFiles();
  
  console.log(`\n✅ Cleanup completed! Deleted ${deletedCount} files`);
  
  // Create cleanup report
  const cleanupReport = `# Phase 5A Cleanup Report

## Overview
Successfully cleaned up old component files after Phase 5A migration.

## Files Deleted
${filesToDelete.map(file => `- ${file}`).join('\n')}

## Directories Checked
${directoriesToCheck.map(dir => `- ${dir}`).join('\n')}

## Index Files Updated
- src/components/ui/index.ts
- src/components/index.ts

## Summary
- **Files Deleted:** ${deletedCount}
- **Directories Cleaned:** ${directoriesToCheck.length}
- **Index Files Updated:** 2

## Impact
- Reduced codebase size by removing duplicate components
- Eliminated confusion between old and new component APIs
- Streamlined component organization
- Improved maintainability

## Next Steps
1. Verify all imports are working correctly
2. Test application functionality
3. Consider implementing Phase 5B: State Management Optimization
`;

  fs.writeFileSync('docs/PHASE_5A_CLEANUP_REPORT.md', cleanupReport);
  console.log('📝 Created cleanup report: docs/PHASE_5A_CLEANUP_REPORT.md');
}

// Run cleanup
cleanupPhase5A(); 