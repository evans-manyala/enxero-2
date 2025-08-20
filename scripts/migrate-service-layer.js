#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Phase 2: Service Layer Migration Script
console.log('🔄 Starting Phase 2: Service Layer Migration...');

// Files that need to be updated for auth service migration
const authServiceFiles = [
  'src/context/auth-context-unified.tsx',
  'src/hooks/use-auth/useAuth.ts',
  'src/components/auth/ProtectedRoute.tsx',
  'src/app/(auth)/login/page.tsx',
  'src/app/(auth)/register/step1/page.tsx',
  'src/app/(auth)/register/step2/page.tsx',
  'src/app/(auth)/register/step3/page.tsx',
  'src/app/(auth)/forgot-password/page.tsx',
  'src/app/(auth)/activate/page.tsx',
];

// Documentation service files
const documentationServiceFiles = [
  'src/app/workspace/studio/design-dashboards/[id]/edit/page.tsx',
  'src/components/documentation/RichTextEditor.tsx',
  'src/components/documentation/VersionHistory.tsx',
];

// Update auth service imports
console.log('📝 Updating auth service imports...');
authServiceFiles.forEach(filePath => {
  if (fs.existsSync(filePath)) {
    console.log(`  Processing: ${filePath}`);
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace old auth service imports
    content = content.replace(
      /from ["']@\/services\/auth["']/g,
      "from '@/services/auth/unifiedAuthService'"
    );
    
    content = content.replace(
      /from ["']@\/services\/auth\/authService["']/g,
      "from '@/services/auth/unifiedAuthService'"
    );
    
    // Replace service instantiation
    content = content.replace(
      /authService\./g,
      'unifiedAuthService.'
    );
    
    content = content.replace(
      /AuthService\.getInstance\(\)/g,
      'unifiedAuthService'
    );
    
    fs.writeFileSync(filePath, content);
    console.log(`  ✅ Updated: ${filePath}`);
  } else {
    console.log(`  ⚠️  File not found: ${filePath}`);
  }
});

// Update documentation service imports
console.log('📝 Updating documentation service imports...');
documentationServiceFiles.forEach(filePath => {
  if (fs.existsSync(filePath)) {
    console.log(`  Processing: ${filePath}`);
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace old documentation service imports
    content = content.replace(
      /from ["']@\/services\/documentationService["']/g,
      "from '@/services/documentation/unifiedDocumentationService'"
    );
    
    content = content.replace(
      /from ["']@\/services\/documentationServiceEnhanced["']/g,
      "from '@/services/documentation/unifiedDocumentationService'"
    );
    
    // Replace service instantiation
    content = content.replace(
      /documentationService\./g,
      'unifiedDocumentationService.'
    );
    
    content = content.replace(
      /documentationServiceEnhanced\./g,
      'unifiedDocumentationService.'
    );
    
    fs.writeFileSync(filePath, content);
    console.log(`  ✅ Updated: ${filePath}`);
  } else {
    console.log(`  ⚠️  File not found: ${filePath}`);
  }
});

// Update services index file
const servicesIndexPath = 'src/services/index.ts';
if (fs.existsSync(servicesIndexPath)) {
  console.log('📝 Updating services index file...');
  
  let content = fs.readFileSync(servicesIndexPath, 'utf8');
  
  // Replace old exports with new unified services
  content = content.replace(
    /export \* from ["']\.\/auth["']/g,
    "export * from './auth/unifiedAuthService'"
  );
  
  content = content.replace(
    /export \* from ["']\.\/documentationService["']/g,
    "export * from './documentation/unifiedDocumentationService'"
  );
  
  content = content.replace(
    /export \* from ["']\.\/documentationServiceEnhanced["']/g,
    "export * from './documentation/unifiedDocumentationService'"
  );
  
  fs.writeFileSync(servicesIndexPath, content);
  console.log('  ✅ Updated services index file');
}

console.log('');
console.log('🎉 Phase 2 Service Layer Migration completed!');
console.log('');
console.log('Next steps:');
console.log('1. Test the application to ensure services work correctly');
console.log('2. Delete the old service files');
console.log('3. Update any remaining imports manually');
console.log('4. Run tests to verify functionality'); 