#!/usr/bin/env node

/**
 * Icon Import Validation Script
 * 
 * This script validates all Lucide React icon imports across the project
 * to prevent runtime errors from non-existent icons.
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

// Function to check a file for invalid icon imports
function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];
  
  // Look for lucide-react imports
  const importRegex = /import\s*{([^}]+)}\s*from\s*['"]lucide-react['"]/g;
  let match;
  
  while ((match = importRegex.exec(content)) !== null) {
    const imports = match[1]
      .split(',')
      .map(imp => imp.trim().split(' as ')[0].trim())
      .filter(imp => imp && !imp.startsWith('//'));
    
    for (const iconName of imports) {
      if (INVALID_ICONS.includes(iconName)) {
        issues.push({
          file: filePath,
          icon: iconName,
          line: content.substring(0, match.index).split('\n').length
        });
      }
    }
  }
  
  return issues;
}

// Main validation function
function validateIcons() {
  console.log('🔍 Validating Lucide React icon imports...\n');
  
  const srcDir = path.join(path.dirname(__dirname), 'src');
  const files = findJSXFiles(srcDir);
  const allIssues = [];
  
  for (const file of files) {
    const issues = checkFile(file);
    allIssues.push(...issues);
  }
  
  if (allIssues.length === 0) {
    console.log('✅ All icon imports are valid!');
    console.log(`📁 Checked ${files.length} files`);
    return true;
  } else {
    console.log('❌ Found invalid icon imports:\n');
    
    for (const issue of allIssues) {
      const relativePath = path.relative(path.dirname(__dirname), issue.file);
      console.log(`📄 ${relativePath}:${issue.line}`);
      console.log(`   ❌ Invalid icon: ${issue.icon}`);
      console.log(`   💡 Suggestion: Use SocialIcons.${issue.icon} or inline SVG\n`);
    }
    
    console.log('🔧 To fix these issues:');
    console.log('1. Replace invalid icons with SocialIcons components');
    console.log('2. Use inline SVG for social media icons');
    console.log('3. Find alternative Lucide icons');
    
    return false;
  }
}

// Run validation
const isValid = validateIcons();
process.exit(isValid ? 0 : 1);