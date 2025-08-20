#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Cleanup script to remove old auth context files
console.log('🧹 Starting auth context cleanup...');

// Files to delete
const filesToDelete = [
  'src/context/auth-context-new.tsx',
  'src/hooks/use-auth/useAuth.ts',
  'src/services/auth-service.ts',
];

// Directories to check for empty state
const directoriesToCheck = [
  'src/hooks/use-auth',
  'src/services/auth',
];

// Delete files
filesToDelete.forEach(filePath => {
  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
      console.log(`🗑️  Deleted ${filePath}`);
    } catch (error) {
      console.log(`❌ Failed to delete ${filePath}: ${error.message}`);
    }
  } else {
    console.log(`⚠️  File not found: ${filePath}`);
  }
});

// Check and remove empty directories
directoriesToCheck.forEach(dirPath => {
  if (fs.existsSync(dirPath)) {
    try {
      const files = fs.readdirSync(dirPath);
      if (files.length === 0) {
        fs.rmdirSync(dirPath);
        console.log(`🗑️  Removed empty directory: ${dirPath}`);
      } else {
        console.log(`📁 Directory not empty, keeping: ${dirPath}`);
        console.log(`   Files remaining: ${files.join(', ')}`);
      }
    } catch (error) {
      console.log(`❌ Error checking directory ${dirPath}: ${error.message}`);
    }
  }
});

// Update package.json scripts if needed
const packageJsonPath = 'package.json';
if (fs.existsSync(packageJsonPath)) {
  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    // Add cleanup script if it doesn't exist
    if (!packageJson.scripts) {
      packageJson.scripts = {};
    }
    
    if (!packageJson.scripts['cleanup-auth']) {
      packageJson.scripts['cleanup-auth'] = 'node scripts/cleanup-auth-duplicates.js';
    }
    
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
    console.log('✅ Updated package.json with cleanup script');
  } catch (error) {
    console.log(`❌ Failed to update package.json: ${error.message}`);
  }
}

console.log('');
console.log('🎉 Auth context cleanup completed!');
console.log('');
console.log('Summary:');
console.log('- Removed duplicate auth context files');
console.log('- Cleaned up empty directories');
console.log('- Updated package.json scripts');
console.log('');
console.log('Next steps:');
console.log('1. Run tests to ensure everything works');
console.log('2. Update documentation');
console.log('3. Commit changes with clear commit message'); 