#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Expo App Setup...\n');

const checks = [
  {
    name: 'package.json exists',
    check: () => fs.existsSync('package.json'),
  },
  {
    name: 'node_modules installed',
    check: () => fs.existsSync('node_modules'),
  },
  {
    name: 'Firebase service exists',
    check: () => fs.existsSync('src/services/firebase.ts'),
  },
  {
    name: 'Auth service exists',
    check: () => fs.existsSync('src/services/auth.ts'),
  },
  {
    name: 'UserContext exists',
    check: () => fs.existsSync('src/contexts/UserContext.tsx'),
  },
  {
    name: 'All screens exist',
    check: () => {
      return ['LoginScreen.tsx', 'RegisterScreen.tsx', 'HomeScreen.tsx', 'ProfileScreen.tsx']
        .every(screen => fs.existsSync(path.join('src/screens', screen)));
    },
  },
  {
    name: 'Navigation setup exists',
    check: () => fs.existsSync('src/navigation/AppNavigator.tsx'),
  },
  {
    name: 'Validation utils exist',
    check: () => fs.existsSync('src/utils/validation.ts'),
  },
  {
    name: 'App.tsx configured',
    check: () => {
      const content = fs.readFileSync('App.tsx', 'utf8');
      return content.includes('UserProvider') && content.includes('AppNavigator');
    },
  },
  {
    name: 'Assets copied',
    check: () => {
      return fs.existsSync('assets/yoga.png') && fs.existsSync('assets/profile-image.png');
    },
  },
];

let passed = 0;
let failed = 0;

checks.forEach(({ name, check }) => {
  try {
    if (check()) {
      console.log(`✅ ${name}`);
      passed++;
    } else {
      console.log(`❌ ${name}`);
      failed++;
    }
  } catch (error) {
    console.log(`❌ ${name} (error: ${error.message})`);
    failed++;
  }
});

console.log(`\n📊 Results: ${passed} passed, ${failed} failed`);

if (failed === 0) {
  console.log('\n✨ Setup verification complete! You can now run the app with: npm start\n');
  process.exit(0);
} else {
  console.log('\n⚠️  Some checks failed. Please review the errors above.\n');
  process.exit(1);
}
