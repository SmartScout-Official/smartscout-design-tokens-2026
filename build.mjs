import { promises as fs } from 'node:fs';

const tokens = JSON.parse(await fs.readFile('tokens/tokens.json', 'utf8'));
const resolved = JSON.parse(await fs.readFile('tokens/tokens.resolved.json', 'utf8'));
const css = await fs.readFile('tokens/tokens.css', 'utf8');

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

function resolveAlias(value, seen = new Set()) {
  if (!isAlias(value)) return value;
  const key = value.trim();
  if (seen.has(key)) throw new Error(`circular alias ${key}`);
  seen.add(key);
  const node = getPath(tokens, aliasPath(key));
  const next = node && typeof node === 'object' && '$value' in node ? node.$value : node;
  if (next === undefined) throw new Error(`unresolved alias ${key}`);
  return resolveAlias(next, seen);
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

const flat = {};
const webflow = [];

walkTokens(tokens, [], (path, token) => {
  const name = path.join('/');
  const modes = token.$extensions?.mode;
  const light = modes ? resolveAlias(modes.light) : resolveAlias(token.$value);
  const dark = modes ? resolveAlias(modes.dark) : light;
  const flatKey = path
    .map((part) => part.replace(/(^|[-_/])([a-zA-Z0-9])/g, (_, __, ch) => ch.toUpperCase()).replace(/[^a-zA-Z0-9]/g, ''))
    .join('');
  flat[flatKey] = light;
  if (typeof light === 'object') return;
  webflow.push({
    name,
    type: token.$type || tokens[path[0]]?.$type || '',
    light,
    dark,
    description: token.$description || '',
  });
});

await fs.mkdir('dist', { recursive: true });
await fs.writeFile('dist/variables.css', css);
await fs.writeFile(
  'dist/webflow-variables.json',
  JSON.stringify({ generated: new Date().toISOString().slice(0, 10), variables: webflow }, null, 2) + '\n',
);
await fs.writeFile('dist/tokens.flat.json', JSON.stringify(flat, null, 2) + '\n');
console.log('build complete');
