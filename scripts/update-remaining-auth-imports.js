#!/usr/bin/env node

const fs = require('fs');

// Update remaining auth service imports
console.log('🔄 Updating remaining auth service imports...');

const filesToUpdate = [
  'src/hooks/use-login-step1-form.ts',
  'src/hooks/use-recover-password-step2-form.ts',
  'src/hooks/use-register-step1-form.ts',
  'src/hooks/use-registration-form.ts',
  'src/hooks/use-recover-password-step1-form.ts',
  'src/hooks/use-recover-password-step3-form.ts',
  'src/hooks/use-login-step3-form.ts',
  'src/hooks/use-login-step2-form.ts',
  'src/hooks/use-forgot-password-form.ts',
  'src/hooks/use-activate-account-form.ts',
];

filesToUpdate.forEach(filePath => {
  if (fs.existsSync(filePath)) {
    console.log(`  Processing: ${filePath}`);
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace import
    content = content.replace(
      /import \{ AuthService \} from ["']@\/services\/auth["']/g,
      "import { unifiedAuthService } from '@/services/auth/unifiedAuthService'"
    );
    
    // Replace service instantiation
    content = content.replace(
      /const authService = AuthService\.getInstance\(\)/g,
      ''
    );
    
    content = content.replace(
      /authService\./g,
      'unifiedAuthService.'
    );
    
    fs.writeFileSync(filePath, content);
    console.log(`  ✅ Updated: ${filePath}`);
  } else {
    console.log(`  ⚠️  File not found: ${filePath}`);
  }
});

console.log('');
console.log('🎉 Remaining auth imports updated!'); 