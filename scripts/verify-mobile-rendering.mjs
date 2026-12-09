#!/usr/bin/env node
/**
 * Guards against touch-scroll repaint artifacts from a viewport-fixed body background.
 *
 * Run: npm run test:mobile-rendering
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CSS = fs.readFileSync(path.join(REPO, 'src/styles/globals.css'), 'utf8');

const fixedBackground = /body\s*\{[^}]*background-attachment:\s*fixed\s*;/s.test(CSS);
const touchOverride = /@media\s*\(pointer:\s*coarse\)\s*\{\s*body\s*\{[^}]*background-attachment:\s*scroll\s*;/s.test(CSS);

if (!fixedBackground || !touchOverride) {
  console.error('Mobile rendering checks failed:');
  if (!fixedBackground) console.error('  FAIL desktop body background should remain fixed');
  if (!touchOverride) console.error('  FAIL coarse-pointer devices should use a scrolling body background');
  process.exit(1);
}

console.log('Mobile rendering checks: all passed.');
