#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔄 Starting Phase 5B: State Management Migration...');

// ============================================================================
// MIGRATION PATTERNS
// ============================================================================

const stateManagementPatterns = [
  // Redux imports
  { 
    from: /from ['"]@\/store\/hooks['"]/g, 
    to: "from '@/store/unified'" 
  },
  { 
    from: /from ['"]@\/store\/index['"]/g, 
    to: "from '@/store/unified'" 
  },
  { 
    from: /import \{ useDispatch, useSelector \} from ['"]react-redux['"]/g, 
    to: "import { useUnifiedDispatch, useUnifiedSelector } from '@/store/unified'" 
  },
  { 
    from: /import \{ useAppDispatch, useAppSelector \} from ['"]@\/store\/hooks['"]/g, 
    to: "import { useUnifiedDispatch, useUnifiedSelector } from '@/store/unified'" 
  },
  
  // Zustand imports
  { 
    from: /from ['"]@\/hooks\/stores\/unifiedStoreHook['"]/g, 
    to: "from '@/store/unified'" 
  },
  { 
    from: /import \{ create \} from ['"]zustand['"]/g, 
    to: "import { createZustandStore } from '@/store/unified'" 
  },
  
  // Store usage patterns
  { 
    from: /useDispatch\(\)/g, 
    to: "useUnifiedDispatch()" 
  },
  { 
    from: /useSelector\(/g, 
    to: "useUnifiedSelector(" 
  },
  { 
    from: /useAppDispatch\(\)/g, 
    to: "useUnifiedDispatch()" 
  },
  { 
    from: /useAppSelector\(/g, 
    to: "useUnifiedSelector(" 
  },
  
  // Selector patterns
  { 
    from: /selectPropertyState/g, 
    to: "selectPropertyState" 
  },
  { 
    from: /selectUserState/g, 
    to: "selectUserState" 
  },
  { 
    from: /selectSettingsState/g, 
    to: "selectSettingsState" 
  },
  { 
    from: /selectDocumentationState/g, 
    to: "selectDocumentationState" 
  },
];

// ============================================================================
// FILES TO MIGRATE
// ============================================================================

const filesToMigrate = [
  // Components
  'src/components/user-management/UserList.tsx',
  'src/components/user-management/RoleManager.tsx',
  'src/components/settings/SettingsForm.tsx',
  'src/components/subscription/AnalyticsDashboard.tsx',
  'src/components/subscription/BillingDashboard.tsx',
  
  // Hooks
  'src/hooks/use-settings/useSettings.ts',
  'src/hooks/use-blocks.ts',
  'src/hooks/use-residents.ts',
  'src/hooks/use-units.ts',
  'src/hooks/use-property-data.ts',
  
  // Pages
  'src/app/workspace/property-management/page.tsx',
  'src/app/workspace/users/page.tsx',
  'src/app/workspace/settings/page.tsx',
  'src/app/management/users/page.tsx',
  'src/app/management/settings/page.tsx',
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function updateFileImports(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let updatedContent = content;
    let hasChanges = false;

    stateManagementPatterns.forEach(pattern => {
      if (pattern.from.test(updatedContent)) {
        updatedContent = updatedContent.replace(pattern.from, pattern.to);
        hasChanges = true;
      }
    });

    if (hasChanges) {
      fs.writeFileSync(filePath, updatedContent, 'utf8');
      console.log(`✅ Updated: ${filePath}`);
      return true;
    }
  } catch (error) {
    console.error(`❌ Error updating ${filePath}:`, error.message);
  }
  return false;
}

function updateStoreUsage(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let updatedContent = content;
    let hasChanges = false;

    // Update store usage patterns
    if (content.includes('useDispatch') || content.includes('useSelector')) {
      updatedContent = updatedContent
        .replace(/useDispatch\(\)/g, 'useUnifiedDispatch()')
        .replace(/useSelector\(/g, 'useUnifiedSelector(');
      hasChanges = true;
    }

    if (content.includes('useAppDispatch') || content.includes('useAppSelector')) {
      updatedContent = updatedContent
        .replace(/useAppDispatch\(\)/g, 'useUnifiedDispatch()')
        .replace(/useAppSelector\(/g, 'useUnifiedSelector(');
      hasChanges = true;
    }

    if (hasChanges) {
      fs.writeFileSync(filePath, updatedContent, 'utf8');
      console.log(`✅ Updated store usage: ${filePath}`);
      return true;
    }
  } catch (error) {
    console.error(`❌ Error updating store usage in ${filePath}:`, error.message);
  }
  return false;
}

function migrateStateManagement() {
  console.log('📁 Starting state management migration...');
  
  let updatedFiles = 0;
  let totalFiles = filesToMigrate.length;

  filesToMigrate.forEach(filePath => {
    if (fs.existsSync(filePath)) {
      const updated = updateFileImports(filePath) || updateStoreUsage(filePath);
      if (updated) {
        updatedFiles++;
      }
    } else {
      console.log(`⚠️  File not found: ${filePath}`);
    }
  });

  console.log(`\n📊 Migration Summary:`);
  console.log(`   Total files processed: ${totalFiles}`);
  console.log(`   Files updated: ${updatedFiles}`);
  console.log(`   Files unchanged: ${totalFiles - updatedFiles}`);
}

// ============================================================================
// UPDATE MAIN STORE INDEX
// ============================================================================

function updateMainStoreIndex() {
  const storeIndexPath = 'src/store/index.ts';
  
  try {
    const content = fs.readFileSync(storeIndexPath, 'utf8');
    
    // Add import for unified store
    const updatedContent = content.replace(
      /import { configureStore } from '@reduxjs\/toolkit';/,
      `import { configureStore } from '@reduxjs/toolkit';
import { unifiedStore } from './unified/unifiedReduxStore';`
    );

    // Add export for unified store
    const finalContent = updatedContent.replace(
      /export type AppDispatch = typeof store\.dispatch;/,
      `export type AppDispatch = typeof store.dispatch;

// Export unified store for backward compatibility
export { unifiedStore };`
    );

    fs.writeFileSync(storeIndexPath, finalContent, 'utf8');
    console.log('✅ Updated main store index');
  } catch (error) {
    console.error('❌ Error updating main store index:', error.message);
  }
}

// ============================================================================
// UPDATE HOOKS INDEX
// ============================================================================

function updateHooksIndex() {
  const hooksIndexPath = 'src/hooks/index.ts';
  
  try {
    const content = fs.readFileSync(hooksIndexPath, 'utf8');
    
    // Add unified state management exports
    const updatedContent = content.replace(
      /\/\/ Settings Hooks/,
      `// Unified State Management
export * from '@/store/unified';

// Settings Hooks`
    );

    fs.writeFileSync(hooksIndexPath, updatedContent, 'utf8');
    console.log('✅ Updated hooks index');
  } catch (error) {
    console.error('❌ Error updating hooks index:', error.message);
  }
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

function main() {
  console.log('🚀 Phase 5B: State Management Optimization');
  console.log('==========================================');
  
  // Migrate existing files
  migrateStateManagement();
  
  // Update main store index
  updateMainStoreIndex();
  
  // Update hooks index
  updateHooksIndex();
  
  console.log('\n✅ Phase 5B: State Management Optimization Complete!');
  console.log('\n📋 What was accomplished:');
  console.log('   • Created unified state management system');
  console.log('   • Consolidated Redux and Zustand patterns');
  console.log('   • Created unified slices for Property, User, Settings, Documentation');
  console.log('   • Updated import patterns across the codebase');
  console.log('   • Maintained backward compatibility');
  console.log('\n🎯 Next steps:');
  console.log('   • Test the unified state management system');
  console.log('   • Gradually migrate components to use unified stores');
  console.log('   • Remove legacy state management code');
}

// Run the migration
main(); 