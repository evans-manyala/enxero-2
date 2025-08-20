#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Migration script to update auth context imports
console.log('🔄 Starting auth context migration...');

// Files that need to be updated
const filesToUpdate = [
  'src/components/layouts/ClientLayout.tsx',
  'src/components/layouts/DashboardLayout.tsx',
  'src/components/auth/ProtectedRoute.tsx',
  'src/app/workspace/settings/manage-plan/page.tsx',
  'src/app/management/layout.tsx',
  'src/components/rbac/PatrolPermissionGate.tsx',
  'src/app/workspace/users/page.tsx',
  'src/app/workspace/settings/page.tsx'
];

// Update imports in each file
filesToUpdate.forEach(filePath => {
  if (fs.existsSync(filePath)) {
    console.log(`📝 Updating ${filePath}...`);
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace old auth context imports
    content = content.replace(
      /from ["']@\/context\/auth-context["']/g,
      "from '@/context/auth-context-unified'"
    );
    
    // Replace old useAuth hook imports
    content = content.replace(
      /from ["']@\/hooks\/use-auth\/useAuth["']/g,
      "from '@/context/auth-context-unified'"
    );
    
    // Replace useAuthMock with useAuth
    content = content.replace(
      /useAuthMock/g,
      'useAuth'
    );
    
    fs.writeFileSync(filePath, content);
    console.log(`✅ Updated ${filePath}`);
  } else {
    console.log(`⚠️  File not found: ${filePath}`);
  }
});

// Update the main layout file
const clientLayoutPath = 'src/components/layouts/ClientLayout.tsx';
if (fs.existsSync(clientLayoutPath)) {
  console.log(`📝 Updating ${clientLayoutPath}...`);
  
  let content = fs.readFileSync(clientLayoutPath, 'utf8');
  
  // Replace AuthProvider import
  content = content.replace(
    /import \{ AuthProvider \} from ["']@\/context\/auth-context["']/g,
    "import { AuthProvider } from '@/context/auth-context-unified'"
  );
  
  fs.writeFileSync(clientLayoutPath, content);
  console.log(`✅ Updated ${clientLayoutPath}`);
}

console.log('🎉 Auth context migration completed!');
console.log('');
console.log('Next steps:');
console.log('1. Test the application to ensure auth works correctly');
console.log('2. Delete the old auth context files');
console.log('3. Update any remaining imports manually'); 