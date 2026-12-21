#!/usr/bin/env node
/**
 * Zero-dependency SmartScout token validator.
 * Run: node scripts/validate.mjs
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokensPath = join(root, 'tokens/tokens.json');
const resolvedPath = join(root, 'tokens/tokens.resolved.json');
const cssPath = join(root, 'tokens/tokens.css');

const ALLOWED_RADIUS = new Set([0, 3, 5, 10, 9999]);
const errors = [];

function fail(message) {
  errors.push(message);
}

function readJson(path, label) {
  let raw;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (err) {
    fail(`${label} could not be read: ${err.message}`);
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    fail(`${label} does not parse as JSON: ${err.message}`);
    return null;
  }
}

function isAlias(value) {
  return typeof value === 'string' && /^\{.+\}$/.test(value.trim());
}

function aliasPath(value) {
  return value.trim().slice(1, -1).split('.');
}

function getPath(tree, path) {
  let cur = tree;
  for (const part of path) {
    if (cur == null || typeof cur !== 'object' || !(part in cur)) return undefined;
    cur = cur[part];
  }
  return cur;
}

function tokenValue(node) {
  if (node && typeof node === 'object' && '$value' in node) return node.$value;
  return node;
}

function resolveAlias(tree, value, seen = new Set()) {
  if (!isAlias(value)) return value;
  const key = value.trim();
  if (seen.has(key)) throw new Error(`circular alias ${key}`);
  seen.add(key);
  const node = getPath(tree, aliasPath(key));
  if (node === undefined) throw new Error(`unresolved alias ${key}`);
  const next = tokenValue(node);
  if (next === undefined) throw new Error(`alias ${key} has no value`);
  return resolveAlias(tree, next, seen);
}

function walkTokens(node, path, visit) {
  if (!node || typeof node !== 'object') return;
  if ('$value' in node) {
    visit(path, node);
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    walkTokens(child, path.concat(key), visit);
  }
}

function normalizeHex(value) {
  return String(value).trim().toUpperCase();
}

function radiusNumber(value) {
  if (typeof value === 'number') return value;
  const match = String(value).trim().match(/^(-?\d+(?:\.\d+)?)(px)?$/i);
  return match ? Number(match[1]) : NaN;
}

function collectRadiusValues(label, values) {
  for (const [name, value] of values) {
    const n = radiusNumber(value);
    if (!ALLOWED_RADIUS.has(n)) {
      fail(`${label} radius ${name} is ${value}; allowed values are 0, 3, 5, 10, 9999`);
    }
    if (n === 15 || n === 20) {
      fail(`${label} radius ${name} still uses retired value ${n}`);
    }
  }
}

function bracesBalanced(css) {
  let depth = 0;
  let inComment = false;
  let inString = null;
  for (let i = 0; i < css.length; i += 1) {
    const ch = css[i];
    const next = css[i + 1];
    if (inComment) {
      if (ch === '*' && next === '/') {
        inComment = false;
        i += 1;
      }
      continue;
    }
    if (inString) {
      if (ch === '\\') {
        i += 1;
        continue;
      }
      if (ch === inString) inString = null;
      continue;
    }
    if (ch === '/' && next === '*') {
      inComment = true;
      i += 1;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = ch;
      continue;
    }
    if (ch === '{') depth += 1;
    if (ch === '}') {
      depth -= 1;
      if (depth < 0) return false;
    }
  }
  return depth === 0 && !inComment && !inString;
}

const tokens = readJson(tokensPath, 'tokens/tokens.json');
const resolved = readJson(resolvedPath, 'tokens/tokens.resolved.json');

let css = '';
try {
  css = readFileSync(cssPath, 'utf8');
} catch (err) {
  fail(`tokens/tokens.css could not be read: ${err.message}`);
}

if (tokens) {
  const aliases = [];
  walkTokens(tokens, [], (path, token) => {
    const values = [token.$value];
    const modes = token.$extensions?.mode;
    if (modes) {
      values.push(modes.light, modes.dark);
    }
    for (const value of values) {
      if (isAlias(value)) aliases.push({ path: path.join('.'), value });
    }
  });

  if (aliases.length === 0) fail('tokens/tokens.json has no semantic aliases to resolve');

  for (const alias of aliases) {
    try {
      const resolvedValue = resolveAlias(tokens, alias.value);
      if (resolvedValue == null || resolvedValue === '') {
        fail(`alias ${alias.value} at ${alias.path} resolved empty`);
      }
    } catch (err) {
      fail(`${alias.path}: ${err.message}`);
    }
  }

  const semantic = tokens.semantic || {};
  walkTokens(semantic, ['semantic'], (path, token) => {
    const modes = token.$extensions?.mode;
    if (!modes?.light || !modes?.dark) {
      fail(`${path.join('.')} is missing Light/Dark mode aliases`);
      return;
    }
    for (const mode of ['light', 'dark']) {
      try {
        resolveAlias(tokens, modes[mode]);
      } catch (err) {
        fail(`${path.join('.')} ${mode}: ${err.message}`);
      }
    }
  });

  const radiusEntries = Object.entries(tokens.radius || {})
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, token]) => [key, tokenValue(token)]);
  collectRadiusValues('tokens/tokens.json', radiusEntries);

  const inverse = tokens.semantic?.border?.inverse;
  if (!inverse) {
    fail('tokens/tokens.json is missing semantic.border.inverse');
  } else {
    try {
      const light = normalizeHex(resolveAlias(tokens, inverse.$extensions?.mode?.light ?? inverse.$value));
      if (light !== '#2C1A5F') {
        fail(`border/inverse Light resolves to ${light}, expected #2C1A5F (purple/800)`);
      }
    } catch (err) {
      fail(`border/inverse Light: ${err.message}`);
    }
  }

  for (let i = 1; i <= 7; i += 1) {
    if (!tokens.semantic?.chart?.[String(i)]) fail(`tokens/tokens.json is missing chart/${i}`);
    if (!tokens.semantic?.chart?.[`${i}-ink`]) fail(`tokens/tokens.json is missing chart/${i}-ink`);
  }
}

if (resolved) {
  const semantic = resolved.semantic || {};
  for (const [name, token] of Object.entries(semantic)) {
    if (!token || typeof token !== 'object') {
      fail(`tokens.resolved.json semantic.${name} is not an object`);
      continue;
    }
    for (const mode of ['light', 'dark']) {
      if (token[mode] == null || token[mode] === '') {
        fail(`tokens.resolved.json semantic.${name} is missing ${mode}`);
      }
      const alias = token.alias?.[mode];
      if (!alias) {
        fail(`tokens.resolved.json semantic.${name} is missing alias.${mode}`);
        continue;
      }
      if (!isAlias(alias)) {
        fail(`tokens.resolved.json semantic.${name} alias.${mode} is not an alias`);
        continue;
      }
      // primitives.purple.800 → resolved.primitives["purple.800"]
      const parts = aliasPath(alias);
      let found;
      if (parts[0] === 'primitives' && parts.length >= 3) {
        found = resolved.primitives?.[parts.slice(1).join('.')];
      } else {
        found = getPath(resolved, parts);
      }
      if (found == null) {
        fail(`tokens.resolved.json semantic.${name} alias.${mode} ${alias} does not resolve`);
      }
    }
  }

  collectRadiusValues(
    'tokens/tokens.resolved.json',
    Object.entries(resolved.radius || {}),
  );

  const inverseLight = normalizeHex(resolved.semantic?.['border.inverse']?.light);
  if (inverseLight !== '#2C1A5F') {
    fail(`tokens.resolved.json border.inverse Light is ${inverseLight}, expected #2C1A5F`);
  }

  for (let i = 1; i <= 7; i += 1) {
    if (!resolved.semantic?.[`chart.${i}`]) fail(`tokens.resolved.json is missing chart.${i}`);
    if (!resolved.semantic?.[`chart.${i}-ink`]) fail(`tokens.resolved.json is missing chart.${i}-ink`);
  }
}

if (css) {
  for (const selector of [':root', '[data-theme="dark"]', '.theme-dark']) {
    if (!css.includes(selector)) fail(`tokens/tokens.css is missing ${selector}`);
  }
  if (!bracesBalanced(css)) fail('tokens/tokens.css has unbalanced braces');
  if (!css.includes('--border-inverse: var(--purple-800)')) {
    fail('tokens/tokens.css Light --border-inverse is not var(--purple-800)');
  }
  for (let i = 1; i <= 7; i += 1) {
    if (!css.includes(`--chart-${i}:`)) fail(`tokens/tokens.css is missing --chart-${i}`);
    if (!css.includes(`--chart-${i}-ink:`)) fail(`tokens/tokens.css is missing --chart-${i}-ink`);
  }
  const radiusBlock = [...css.matchAll(/--radius-[a-z]+:\s*([^;]+);/g)];
  collectRadiusValues(
    'tokens/tokens.css',
    radiusBlock.map((match) => [match[0], match[1]]),
  );
}

if (errors.length) {
  console.error(`validate failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('validate ok');
console.log(`- parsed ${tokensPath.replace(root + '/', '')} and ${resolvedPath.replace(root + '/', '')}`);
console.log('- semantic aliases resolve');
console.log('- radius tokens are 0 / 3 / 5 / 10 / 9999');
console.log('- border/inverse Light is #2C1A5F');
console.log('- chart/1–7 and chart/1-ink–7-ink exist');
console.log('- tokens.css has :root, [data-theme="dark"], .theme-dark, and balanced braces');
