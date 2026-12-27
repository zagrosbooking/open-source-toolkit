#!/usr/bin/env node
import { suggestLabel } from '../src/triage.js';

const title = process.argv.slice(2).join(' ').trim();

if (!title) {
  console.error('Usage: node bin/triage.js "issue title"');
  process.exit(1);
}

console.log(suggestLabel(title));
