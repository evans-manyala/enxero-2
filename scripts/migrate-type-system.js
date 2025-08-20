#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔄 Starting Phase 3: Type System Migration...');

// Files to update with their import mappings
const importMappings = {
  // Documentation types
  'documentation.ts': 'documentation/unifiedDocumentation.ts',
  'documentationEnhanced.ts': 'documentation/unifiedDocumentation.ts',
  
  // User types
  'auth/user.ts': 'auth/unifiedUser.ts',
  'state/context.ts': 'auth/unifiedUser.ts',
  'rbac/roles.ts': 'auth/unifiedUser.ts',
  'subscription/index.ts': 'auth/unifiedUser.ts',
  
  // RBAC types
  'rbac/permissions.ts': 'rbac/unifiedRBAC.ts',
  'rbac/roles.ts': 'rbac/unifiedRBAC.ts',
  'rbac/settingsRoles.ts': 'rbac/unifiedRBAC.ts',
  'rbac/settingsPermissions.ts': 'rbac/unifiedRBAC.ts',
  'rbac/serviceTypes.ts': 'rbac/unifiedRBAC.ts',
  'rbac/roleHierarchy.ts': 'rbac/unifiedRBAC.ts',
  'rbac/rolePermissions.ts': 'rbac/unifiedRBAC.ts',
};

// Directories to scan
const directories = [
  'src/components',
  'src/hooks',
  'src/services',
  'src/store',
  'src/utils',
  'src/middleware',
  'src/app',
];

// Type import patterns to replace
const typeImportPatterns = [
  // Documentation types
  {
    from: /from ['"]@\/types\/documentation['"]/g,
    to: "from '@/types/documentation/unifiedDocumentation'"
  },
  {
    from: /from ['"]@\/types\/documentationEnhanced['"]/g,
    to: "from '@/types/documentation/unifiedDocumentation'"
  },
  
  // User types
  {
    from: /from ['"]@\/types\/auth\/user['"]/g,
    to: "from '@/types/auth/unifiedUser'"
  },
  {
    from: /from ['"]@\/types\/state\/context['"]/g,
    to: "from '@/types/auth/unifiedUser'"
  },
  {
    from: /from ['"]@\/types\/auth['"]/g,
    to: "from '@/types/auth/unifiedUser'"
  },
  
  // RBAC types
  {
    from: /from ['"]@\/types\/rbac\/permissions['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
  {
    from: /from ['"]@\/types\/rbac\/roles['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
  {
    from: /from ['"]@\/types\/rbac\/settingsRoles['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
  {
    from: /from ['"]@\/types\/rbac\/settingsPermissions['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
  {
    from: /from ['"]@\/types\/rbac\/serviceTypes['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
  {
    from: /from ['"]@\/types\/rbac\/roleHierarchy['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
  {
    from: /from ['"]@\/types\/rbac\/rolePermissions['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
  {
    from: /from ['"]@\/types\/rbac['"]/g,
    to: "from '@/types/rbac/unifiedRBAC'"
  },
];

// Specific type name mappings
const typeNameMappings = [
  // Documentation types
  { from: 'DocumentationFolder', to: 'DocumentationFolder' },
  { from: 'DocumentationDocument', to: 'DocumentationDocument' },
  { from: 'DocumentVersion', to: 'DocumentVersion' },
  { from: 'VersionHistory', to: 'VersionHistory' },
  { from: 'CreateDocumentRequest', to: 'CreateDocumentRequest' },
  { from: 'UpdateDocumentRequest', to: 'UpdateDocumentRequest' },
  { from: 'CreateFolderRequest', to: 'CreateFolderRequest' },
  { from: 'UpdateFolderRequest', to: 'UpdateFolderRequest' },
  { from: 'DocumentationSearchParams', to: 'DocumentationSearchParams' },
  
  // User types
  { from: 'User', to: 'User' },
  { from: 'ContextUser', to: 'ContextUser' },
  { from: 'UserRoleAssignment', to: 'UserRoleAssignment' },
  { from: 'UserFeatureAccess', to: 'UserFeatureAccess' },
  { from: 'UserSeatsFormData', to: 'UserSeatsFormData' },
  
  // RBAC types
  { from: 'RBACRole', to: 'RBACRole' },
  { from: 'RBACPermission', to: 'RBACPermission' },
  { from: 'RoleHierarchy', to: 'RoleHierarchy' },
  { from: 'TemporaryRole', to: 'TemporaryRole' },
  { from: 'PermissionCheckResult', to: 'PermissionCheckResult' },
  { from: 'BatchPermissionCheck', to: 'BatchPermissionCheck' },
  { from: 'BatchPermissionResult', to: 'BatchPermissionResult' },
  { from: 'RoleAssignmentRequest', to: 'RoleAssignmentRequest' },
  { from: 'RoleRevocationRequest', to: 'RoleRevocationRequest' },
  { from: 'SettingsRole', to: 'SettingsRole' },
  { from: 'SettingsPermission', to: 'SettingsPermission' },
  { from: 'RolePermission', to: 'RolePermission' },
  { from: 'PermissionGroup', to: 'PermissionGroup' },
  { from: 'PermissionAuditLog', to: 'PermissionAuditLog' },
  { from: 'RoleAuditLog', to: 'RoleAuditLog' },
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
    for (const pattern of typeImportPatterns) {
      const newContent = content.replace(pattern.from, pattern.to);
      if (newContent !== content) {
        content = newContent;
        updated = true;
      }
    }
    
    // Update specific type imports
    for (const mapping of typeNameMappings) {
      const importPattern = new RegExp(`import\\s*{[^}]*\\b${mapping.from}\\b[^}]*}\\s*from\\s*['"][^'"]*['"]`, 'g');
      const newContent = content.replace(importPattern, (match) => {
        return match.replace(mapping.from, mapping.to);
      });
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
function migrateTypeSystem() {
  console.log('📝 Updating type imports...');
  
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
  const success = migrateTypeSystem();
  
  if (success) {
    console.log('\n🎉 Phase 3 Type System Migration completed!');
    console.log('\n📋 Next Steps:');
    console.log('  1. Test the build: npm run build');
    console.log('  2. Run tests: npm test');
    console.log('  3. Remove old type files');
    console.log('  4. Update type exports in index files');
  } else {
    console.log('\n⚠️  No files were updated. Check if the patterns match your codebase.');
  }
}

module.exports = { migrateTypeSystem }; 