#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔄 Starting Phase 5A: Component Library Migration...');

// Component import patterns to replace
const componentImportPatterns = [
  // Button imports
  {
    from: /from ['"]@\/components\/ui\/button['"]/g,
    to: "from '@/components/ui/unified'"
  },
  {
    from: /import \{ Button \} from ['"]@\/components\/ui\/button['"]/g,
    to: "import { Button } from '@/components/ui/unified'"
  },
  
  // Input imports
  {
    from: /from ['"]@\/components\/ui\/input['"]/g,
    to: "from '@/components/ui/unified'"
  },
  {
    from: /import \{ Input \} from ['"]@\/components\/ui\/input['"]/g,
    to: "import { Input } from '@/components/ui/unified'"
  },
  
  // Form field imports
  {
    from: /from ['"]@\/components\/ui\/form['"]/g,
    to: "from '@/components/ui/unified'"
  },
  {
    from: /import \{ FormField \} from ['"]@\/components\/ui\/form['"]/g,
    to: "import { FormField } from '@/components/ui/unified'"
  },
  
  // Label imports
  {
    from: /from ['"]@\/components\/ui\/label['"]/g,
    to: "from '@/components/ui/unified'"
  },
  {
    from: /import \{ Label \} from ['"]@\/components\/ui\/label['"]/g,
    to: "import { Label } from '@/components/ui/unified'"
  },
  
  // Card imports
  {
    from: /from ['"]@\/components\/ui\/card['"]/g,
    to: "from '@/components/ui/unified'"
  },
  {
    from: /import \{ Card, CardHeader, CardContent, CardFooter \} from ['"]@\/components\/ui\/card['"]/g,
    to: "import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/unified'"
  },
];

// Find TypeScript files
function findTypeScriptFiles(dir) {
  const files = [];
  
  function traverse(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
        traverse(fullPath);
      } else if (item.endsWith('.tsx') || item.endsWith('.ts')) {
        files.push(fullPath);
      }
    }
  }
  
  traverse(dir);
  return files;
}

// Update file imports
function updateFileImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;
    
    for (const pattern of componentImportPatterns) {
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

// Main migration function
function migrateComponentLibrary() {
  console.log('📁 Scanning for TypeScript files...');
  
  const srcDir = path.join(process.cwd(), 'src');
  const files = findTypeScriptFiles(srcDir);
  
  console.log(`📝 Found ${files.length} TypeScript files`);
  console.log('🔄 Updating component imports...');
  
  let updatedCount = 0;
  
  for (const file of files) {
    if (updateFileImports(file)) {
      updatedCount++;
    }
  }
  
  console.log(`✅ Migration completed! Updated ${updatedCount} files`);
  
  // Create documentation
  const docsContent = `# Phase 5A: Component Library Migration

## Overview
Successfully migrated ${updatedCount} files to use the new unified component library.

## Changes Made
- Updated Button imports to use unified Button component
- Updated Input imports to use unified Input component  
- Updated FormField imports to use unified FormField component
- Updated Label imports to use unified Label component
- Updated Card imports to use unified Card component

## New Features Available
- Enhanced Button with loading states, icons, and variants
- Enhanced Input with clearable, searchable, and password toggle
- Enhanced FormField with validation states and accessibility
- Enhanced Label with required/optional indicators
- Enhanced Card with interactive states and variants

## Usage Examples

### Button
\`\`\`tsx
import { Button } from '@/components/ui/unified'

<Button 
  loading={isLoading}
  leftIcon={<Plus />}
  variant="success"
  size="lg"
>
  Create Item
</Button>
\`\`\`

### Input
\`\`\`tsx
import { Input } from '@/components/ui/unified'

<Input
  clearable
  searchable
  onSearch={handleSearch}
  leftIcon={<Search />}
  placeholder="Search items..."
/>
\`\`\`

### FormField
\`\`\`tsx
import { FormField } from '@/components/ui/unified'

<FormField
  name="email"
  label="Email Address"
  required
  error={errors.email?.message}
  password
  showPasswordToggle
/>
\`\`\`

## Next Steps
1. Test all updated components
2. Remove old component files
3. Update component documentation
4. Implement Phase 5B: State Management Optimization
`;

  fs.writeFileSync('docs/PHASE_5A_COMPLETION_REPORT.md', docsContent);
  console.log('📝 Created completion report: docs/PHASE_5A_COMPLETION_REPORT.md');
}

// Run migration
migrateComponentLibrary(); 