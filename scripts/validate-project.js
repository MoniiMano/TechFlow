#!/usr/bin/env node

/**
 * Comprehensive Project Validation Script
 * 
 * This script validates:
 * 1. Lucide React icon imports
 * 2. Custom CSS class usage
 * 3. Component imports
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Icons that don't exist in Lucide React
const INVALID_ICONS = [
  'Github', 'Twitter', 'Linkedin', 'Facebook', 'Instagram', 
  'YouTube', 'Discord', 'Slack', 'WhatsApp', 'Telegram', 
  'Reddit', 'Pinterest', 'TikTok', 'Snapchat', 'Twitch'
];

// Custom CSS classes that should be defined
const REQUIRED_CSS_CLASSES = [
  'text-gradient', 'glow-accent', 'card', 'card-hover', 'float',
  'glass', 'bg-card', 'bg-hover', 'border-primary', 'text-primary',
  'text-secondary', 'accent-primary', 'accent-secondary'
];

// Function to recursively find all JSX/JS files
function findJSXFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      findJSXFiles(fullPath, files);
    } else if (item.match(/\.(jsx?|tsx?)$/)) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Function to check CSS file for class definitions
function checkCSSDefinitions(cssPath) {
  if (!fs.existsSync(cssPath)) {
    return { missing: REQUIRED_CSS_CLASSES, found: [] };
  }
  
  const content = fs.readFileSync(cssPath, 'utf8');
  const found = [];
  const missing = [];
  
  for (const className of REQUIRED_CSS_CLASSES) {
    if (content.includes(`.${className}`) || content.includes(`--${className}`)) {
      found.push(className);
    } else {
      missing.push(className);
    }
  }
  
  return { missing, found };
}

// Function to check a file for invalid icon imports and undefined references
function checkIconImports(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];
  
  // Look for lucide-react imports
  const importRegex = /import\s*{([^}]+)}\s*from\s*['"]lucide-react['"]/g;
  let match;
  
  const importedIcons = new Set();
  
  while ((match = importRegex.exec(content)) !== null) {
    const imports = match[1]
      .split(',')
      .map(imp => imp.trim().split(' as ')[0].trim())
      .filter(imp => imp && !imp.startsWith('//'));
    
    imports.forEach(icon => importedIcons.add(icon));
    
    for (const iconName of imports) {
      if (INVALID_ICONS.includes(iconName)) {
        issues.push({
          file: filePath,
          icon: iconName,
          line: content.substring(0, match.index).split('\n').length,
          type: 'invalid_icon'
        });
      }
    }
  }
  
  // Check for icon usage without imports
  const iconUsageRegex = /<(\w+)\s+className/g;
  let usageMatch;
  
  while ((usageMatch = iconUsageRegex.exec(content)) !== null) {
    const iconName = usageMatch[1];
    // Check if it's likely a Lucide icon (starts with uppercase)
    if (iconName[0] === iconName[0].toUpperCase() && 
        iconName !== 'Link' && iconName !== 'Router' && iconName !== 'Routes' && iconName !== 'Route' &&
        !importedIcons.has(iconName) && 
        !['div', 'span', 'button', 'input', 'form', 'section', 'article', 'header', 'footer', 'nav', 'main'].includes(iconName.toLowerCase())) {
      
      // Check if it's used as JSX component (not HTML element)
      const beforeUsage = content.substring(0, usageMatch.index);
      const linesBefore = beforeUsage.split('\n');
      const currentLine = linesBefore[linesBefore.length - 1];
      
      if (currentLine.includes('<' + iconName)) {
        issues.push({
          file: filePath,
          icon: iconName,
          line: linesBefore.length,
          type: 'missing_import'
        });
      }
    }
  }
  
  return issues;
}

// Main validation function
function validateProject() {
  console.log('🔍 Running comprehensive project validation...\n');
  
  const projectRoot = path.dirname(__dirname);
  const srcDir = path.join(projectRoot, 'src');
  const cssPath = path.join(srcDir, 'index.css');
  
  let allValid = true;
  
  // 1. Validate icon imports
  console.log('📦 Validating Lucide React icon imports...');
  const files = findJSXFiles(srcDir);
  const iconIssues = [];
  
  for (const file of files) {
    const issues = checkIconImports(file);
    iconIssues.push(...issues);
  }
  
  if (iconIssues.length === 0) {
    console.log('✅ All icon imports are valid!');
  } else {
    console.log('❌ Found icon import issues:');
    for (const issue of iconIssues) {
      const relativePath = path.relative(projectRoot, issue.file);
      if (issue.type === 'invalid_icon') {
        console.log(`   📄 ${relativePath}:${issue.line} - Invalid icon: ${issue.icon}`);
      } else if (issue.type === 'missing_import') {
        console.log(`   📄 ${relativePath}:${issue.line} - Missing import: ${issue.icon}`);
      }
    }
    allValid = false;
  }
  
  // 2. Validate CSS classes
  console.log('\n🎨 Validating CSS class definitions...');
  const cssCheck = checkCSSDefinitions(cssPath);
  
  if (cssCheck.missing.length === 0) {
    console.log('✅ All required CSS classes are defined!');
  } else {
    console.log('❌ Missing CSS class definitions:');
    for (const className of cssCheck.missing) {
      console.log(`   🎨 Missing: .${className}`);
    }
    allValid = false;
  }
  
  // 3. Summary
  console.log('\n📊 Validation Summary:');
  console.log(`   📁 Files checked: ${files.length}`);
  console.log(`   🎨 CSS classes found: ${cssCheck.found.length}/${REQUIRED_CSS_CLASSES.length}`);
  console.log(`   🔍 Icon issues: ${iconIssues.length}`);
  
  if (allValid) {
    console.log('\n🎉 All validations passed! Project is ready to run.');
  } else {
    console.log('\n⚠️  Some issues found. Please fix them before running the project.');
  }
  
  return allValid;
}

// Run validation
const isValid = validateProject();
process.exit(isValid ? 0 : 1);