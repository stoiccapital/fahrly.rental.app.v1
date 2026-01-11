#!/usr/bin/env node

import { readFile, readdir, access } from 'fs/promises';
import { constants } from 'fs';
import { join, relative, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

const errors = [];

// Rule A: No raw hex colors
const HEX_COLOR_REGEX = /#[0-9a-fA-F]{3,8}\b/g;

// Rule B: No inline styles
const INLINE_STYLE_REGEX = /style=\{\{/g;

// Rule C: Numeric spacing utilities (but allow arbitrary values)
const NUMERIC_SPACING_PATTERNS = [
  /\bp-\d+\b/g,
  /\bpx-\d+\b/g,
  /\bpy-\d+\b/g,
  /\bpt-\d+\b/g,
  /\bpr-\d+\b/g,
  /\bpb-\d+\b/g,
  /\bpl-\d+\b/g,
  /\bm-\d+\b/g,
  /\bmx-\d+\b/g,
  /\bmy-\d+\b/g,
  /\bmt-\d+\b/g,
  /\bmr-\d+\b/g,
  /\bmb-\d+\b/g,
  /\bml-\d+\b/g,
  /\bgap-\d+\b/g,
  // rounded patterns: ban numeric and named tokens, but allow arbitrary
  /\brounded-\d+\b/g,
  /\brounded-(none|sm|md|lg|xl|2xl|3xl|full)\b/g,
];

function findLineAtIndex(content, index, lines) {
  const before = content.substring(0, index);
  const lineNumber = before.split('\n').length;
  const line = lines[lineNumber - 1];
  return { lineNumber, line: line.trim() };
}

async function checkFile(filePath) {
  const content = await readFile(filePath, 'utf-8');
  const relPath = relative(rootDir, filePath);
  const lines = content.split('\n');
  
  // Rule A: Hex colors
  const hexMatches = [...content.matchAll(HEX_COLOR_REGEX)];
  for (const match of hexMatches) {
    const { lineNumber, line } = findLineAtIndex(content, match.index, lines);
    errors.push({
      rule: 'A',
      message: 'No raw hex colors allowed',
      file: relPath,
      lineNumber,
      line,
    });
  }
  
  // Rule B: Inline styles
  const styleMatches = [...content.matchAll(INLINE_STYLE_REGEX)];
  for (const match of styleMatches) {
    const { lineNumber, line } = findLineAtIndex(content, match.index, lines);
    errors.push({
      rule: 'B',
      message: 'No inline styles allowed (use className instead)',
      file: relPath,
      lineNumber,
      line,
    });
  }
  
  // Rule C: Numeric spacing utilities
  // Scan entire file content for banned spacing utilities
  for (const pattern of NUMERIC_SPACING_PATTERNS) {
    const matches = [...content.matchAll(pattern)];
    for (const match of matches) {
      const { lineNumber, line } = findLineAtIndex(content, match.index, lines);
      errors.push({
        rule: 'C',
        message: `No numeric spacing utilities allowed: ${match[0]}`,
        file: relPath,
        lineNumber,
        line,
      });
    }
  }
}

async function getAllTsTsxFiles(dir) {
  const files = [];
  
  const skipDirs = new Set(['node_modules', '.next', 'dist', 'build', 'out', 'coverage']);
  
  async function walk(currentDir) {
    const entries = await readdir(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = join(currentDir, entry.name);
      
      // Skip node_modules, .next, etc.
      if (entry.name.startsWith('.') && entry.name !== '.github') continue;
      if (skipDirs.has(entry.name)) continue;
      
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.isFile() && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
        files.push(fullPath);
      }
    }
  }
  
  await walk(dir);
  return files;
}

async function parseRoutesFromRegistry() {
  const routesPath = join(rootDir, 'docs', 'registry', 'routes.md');
  const content = await readFile(routesPath, 'utf-8');
  
  const registeredRoutes = new Set();
  const lines = content.split('\n');
  let inAppRoutes = false;
  
  for (const line of lines) {
    if (line.startsWith('## App Routes')) {
      inAppRoutes = true;
      continue;
    }
    
    if (inAppRoutes && line.startsWith('## ') && !line.startsWith('###')) {
      // Hit another major section, stop
      break;
    }
    
    if (inAppRoutes && line.startsWith('### /')) {
      // Extract route path like "### /dashboard" -> "/dashboard" or "### /items/[id]" -> "/items/[id]"
      const routeMatch = line.match(/^###\s+(\/[^\s]+)$/);
      if (routeMatch) {
        registeredRoutes.add(routeMatch[1]);
      }
    }
  }
  
  return registeredRoutes;
}

async function findPageRoutes() {
  const pageRoutes = new Set();
  const appDir = join(rootDir, 'app', '(app)');
  
  async function findPages(dir, baseRoute = '') {
    try {
      const entries = await readdir(dir, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = join(dir, entry.name);
        
        if (entry.isDirectory()) {
          // Skip route groups like (app)
          if (entry.name.startsWith('(') && entry.name.endsWith(')')) {
            await findPages(fullPath, baseRoute);
          } else {
            await findPages(fullPath, `${baseRoute}/${entry.name}`);
          }
        } else if (entry.name === 'page.tsx') {
          // This is a route
          const route = baseRoute || '/';
          pageRoutes.add(route);
        }
      }
    } catch (err) {
      // Directory doesn't exist, skip
      if (err.code !== 'ENOENT') throw err;
    }
  }
  
  await findPages(appDir);
  return pageRoutes;
}

async function checkLockfiles() {
  const forbiddenLockfiles = [
    { name: 'package-lock.json', rule: 'E' },
    { name: 'yarn.lock', rule: 'E' },
  ];
  
  for (const lockfile of forbiddenLockfiles) {
    const lockfilePath = join(rootDir, lockfile.name);
    try {
      await access(lockfilePath, constants.F_OK);
      errors.push({
        rule: lockfile.rule,
        message: `Only pnpm-lock.yaml is allowed in this repository.`,
        file: lockfile.name,
        lineNumber: null,
        line: null,
      });
    } catch (err) {
      // File doesn't exist, which is good
      if (err.code !== 'ENOENT') throw err;
    }
  }
}

async function checkRoutes() {
  const registeredRoutes = await parseRoutesFromRegistry();
  const pageRoutes = await findPageRoutes();
  
  for (const route of pageRoutes) {
    if (!registeredRoutes.has(route)) {
      errors.push({
        rule: 'D',
        message: `Route ${route} is not registered in docs/registry/routes.md`,
        file: 'docs/registry/routes.md',
        lineNumber: null,
        line: null,
      });
    }
  }
}

async function main() {
  console.log('🔍 Running UI Factory enforcement checks...\n');
  
  // Check all TS/TSX files for rules A, B, C
  const files = await getAllTsTsxFiles(rootDir);
  
  for (const file of files) {
    await checkFile(file);
  }
  
  // Check lockfiles (rule E)
  await checkLockfiles();
  
  // Check routes (rule D)
  await checkRoutes();
  
  if (errors.length > 0) {
    console.error('❌ Enforcement checks failed!\n');
    
    for (const error of errors) {
      console.error(`Rule ${error.rule}: ${error.message}`);
      console.error(`  File: ${error.file}`);
      if (error.lineNumber) {
        console.error(`  Line ${error.lineNumber}: ${error.line}`);
      }
      console.error('');
    }
    
    process.exit(1);
  } else {
    console.log('✅ All enforcement checks passed!\n');
    process.exit(0);
  }
}

main().catch((err) => {
  console.error('Error running enforcement checks:', err);
  process.exit(1);
});
