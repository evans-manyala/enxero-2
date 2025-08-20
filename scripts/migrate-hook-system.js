#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔄 Starting Phase 4: Hook System Migration...');

// Hook import patterns to replace
const hookImportPatterns = [
  // Form hooks
  {
    from: /from ['"]@\/hooks\/use-login-step1-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-login-step2-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-login-step3-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-login-step4-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-register-step1-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-register-step2-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-register-step3-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-recover-password-step1-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-recover-password-step2-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-recover-password-step3-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-forgot-password-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-activate-account-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-registration-form['"]/g,
    to: "from '@/hooks/forms/unifiedFormHook'"
  },
  
  // Store hooks
  {
    from: /from ['"]@\/hooks\/use-property-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-block-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-unit-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-resident-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-tenant-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-visitor-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-worker-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-parking-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-report-designer-store['"]/g,
    to: "from '@/hooks/stores/unifiedStoreHook'"
  },
  
  // Utility hooks
  {
    from: /from ['"]@\/hooks\/use-formatted-date['"]/g,
    to: "from '@/hooks/utils/unifiedUtilityHook'"
  },
  {
    from: /from ['"]@\/hooks\/use-client-time['"]/g,
    to: "from '@/hooks/utils/unifiedUtilityHook'"
  },
];

// Directories to scan
const directories = [
  'src/components',
  'src/app',
  'src/hooks',
  'src/store',
  'src/utils',
];

// Recursively find all TypeScript files
function findTypeScriptFiles(dir) {
  const files = [];
  
  function scan(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        scan(fullPath);
      } else if (item.endsWith('.ts') || item.endsWith('.tsx')) {
        files.push(fullPath);
      }
    }
  }
  
  scan(dir);
  return files;
}

// Update imports in a file
function updateFileImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;
    
    // Update import patterns
    for (const pattern of hookImportPatterns) {
      const newContent = content.replace(pattern.from, pattern.to);
      if (newContent !== content) {
        content = newContent;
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

// Main migration function
function migrateHookSystem() {
  console.log('📝 Updating hook imports...');
  
  let totalFiles = 0;
  let updatedFiles = 0;
  
  // Process each directory
  for (const dir of directories) {
    const dirPath = path.join(process.cwd(), dir);
    if (fs.existsSync(dirPath)) {
      const files = findTypeScriptFiles(dirPath);
      totalFiles += files.length;
      
      for (const file of files) {
        if (updateFileImports(file)) {
          updatedFiles++;
        }
      }
    }
  }
  
  console.log(`\n📊 Migration Summary:`);
  console.log(`  Total files processed: ${totalFiles}`);
  console.log(`  Files updated: ${updatedFiles}`);
  console.log(`  Files unchanged: ${totalFiles - updatedFiles}`);
  
  return updatedFiles > 0;
}

// Run the migration
if (require.main === module) {
  const success = migrateHookSystem();
  
  if (success) {
    console.log('\n🎉 Phase 4 Hook System Migration completed!');
    console.log('\n📋 Next Steps:');
    console.log('  1. Test the build: npm run build');
    console.log('  2. Run tests: npm test');
    console.log('  3. Remove old hook files');
    console.log('  4. Update hook exports in index files');
  } else {
    console.log('\n⚠️  No files were updated. Check if the patterns match your codebase.');
  }
}

module.exports = { migrateHookSystem }; 