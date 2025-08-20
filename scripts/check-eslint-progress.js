const { execSync } = require('child_process');

function checkESLintProgress() {
  try {
    console.log('🔍 Checking ESLint issues...\n');
    
    const result = execSync('npx eslint src --quiet', { encoding: 'utf8' });
    const lines = result.split('\n').filter(line => line.trim());
    
    const errors = lines.filter(line => line.includes('error'));
    const warnings = lines.filter(line => line.includes('warning'));
    
    console.log(`📊 ESLint Summary:`);
    console.log(`   Total Issues: ${lines.length}`);
    console.log(`   Errors: ${errors.length}`);
    console.log(`   Warnings: ${warnings.length}`);
    
    // Count by type
    const parsingErrors = lines.filter(line => line.includes('Parsing error'));
    const unusedVars = lines.filter(line => line.includes('no-unused-vars'));
    const explicitAny = lines.filter(line => line.includes('no-explicit-any'));
    const emptyObject = lines.filter(line => line.includes('no-empty-object-type'));
    const unescapedEntities = lines.filter(line => line.includes('no-unescaped-entities'));
    const requireImports = lines.filter(line => line.includes('no-require-imports'));
    
    console.log(`\n📈 Issue Breakdown:`);
    console.log(`   Parsing Errors: ${parsingErrors.length}`);
    console.log(`   Unused Variables: ${unusedVars.length}`);
    console.log(`   Explicit Any Types: ${explicitAny.length}`);
    console.log(`   Empty Object Types: ${emptyObject.length}`);
    console.log(`   Unescaped Entities: ${unescapedEntities.length}`);
    console.log(`   Require Imports: ${requireImports.length}`);
    
    console.log(`\n🎯 Priority Order:`);
    if (parsingErrors.length > 0) {
      console.log(`   1. Fix ${parsingErrors.length} parsing errors first`);
    }
    if (unusedVars.length > 0) {
      console.log(`   2. Fix ${unusedVars.length} unused variables`);
    }
    if (explicitAny.length > 0) {
      console.log(`   3. Replace ${explicitAny.length} explicit any types`);
    }
    if (emptyObject.length > 0) {
      console.log(`   4. Fix ${emptyObject.length} empty object types`);
    }
    if (unescapedEntities.length > 0) {
      console.log(`   5. Fix ${unescapedEntities.length} unescaped entities`);
    }
    if (requireImports.length > 0) {
      console.log(`   6. Convert ${requireImports.length} require imports`);
    }
    
    console.log(`\n💡 Tips:`);
    console.log(`   - Run 'npx eslint src --fix' to auto-fix what's possible`);
    console.log(`   - Focus on parsing errors first as they block ESLint`);
    console.log(`   - Use '_' prefix for intentionally unused variables`);
    console.log(`   - Replace 'any' with 'unknown' for better type safety`);
    
  } catch (error) {
    console.log('❌ Error running ESLint. Make sure you have the dependencies installed.');
  }
}

if (require.main === module) {
  checkESLintProgress();
}

module.exports = { checkESLintProgress }; 