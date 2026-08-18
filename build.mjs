import StyleDictionary from 'style-dictionary';
import { promises as fs } from 'fs';

const MODE_KEY = 'com.smartscout.modes';
const kebab = (p) => p.join('-').replace(/([a-z0-9])([A-Z])/g,'$1-$2').toLowerCase();

// resolve a {a.b.c} reference against the raw token tree
const deref = (ref, tree) => {
  const path = ref.replace(/[{}]/g,'').split('.');
  let cur = tree;
  for (const p of path) { if (!cur) return null; cur = cur[p]; }
  return cur && cur.$value !== undefined ? cur.$value : null;
};

StyleDictionary.registerFormat({
  name: 'smartscout/css-modes',
  format: async ({ dictionary, file }) => {
    const raw = JSON.parse(await fs.readFile('tokens/tokens.json','utf8'));
    const light = [], dark = [], plain = [];
    for (const t of dictionary.allTokens) {
      const name = '--' + kebab(t.path);
      const modes = t.$extensions && t.$extensions[MODE_KEY];
      if (modes) {
        light.push(`  ${name}: ${deref(modes.light, raw) ?? modes.light};`);
        dark.push(`  ${name}: ${deref(modes.dark, raw) ?? modes.dark};`);
      } else {
        let v = t.$value ?? t.value;
        if (typeof v === 'object') continue;
        plain.push(`  ${name}: ${v};`);
      }
    }
    return `/* Generated from tokens.json. Do not edit by hand. */\n\n`
      + `:root {\n${plain.join('\n')}\n\n  /* semantic: light */\n${light.join('\n')}\n}\n\n`
      + `[data-theme="dark"] {\n${dark.join('\n')}\n}\n`;
  }
});

StyleDictionary.registerFormat({
  name: 'smartscout/webflow-json',
  format: async ({ dictionary }) => {
    const raw = JSON.parse(await fs.readFile('tokens/tokens.json','utf8'));
    const out = [];
    for (const t of dictionary.allTokens) {
      const modes = t.$extensions && t.$extensions[MODE_KEY];
      let v = t.$value ?? t.value;
      if (typeof v === 'object') continue;
      out.push({
        name: t.path.join('/'),
        type: t.$type || t.type,
        light: modes ? (deref(modes.light, raw) ?? modes.light) : v,
        dark:  modes ? (deref(modes.dark,  raw) ?? modes.dark)  : v,
        description: t.$description || ''
      });
    }
    return JSON.stringify({ generated: new Date().toISOString().slice(0,10), variables: out }, null, 2);
  }
});

const sd = new StyleDictionary({
  source: ['tokens/tokens.json'],
  preprocessors: ['tokens-studio'].filter(()=>false),
  platforms: {
    css: { transformGroup: 'css', buildPath: 'dist/', files: [
      { destination: 'variables.css', format: 'smartscout/css-modes' } ] },
    webflow: { transformGroup: 'js', buildPath: 'dist/', files: [
      { destination: 'webflow-variables.json', format: 'smartscout/webflow-json' } ] },
    json: { transformGroup: 'js', buildPath: 'dist/', files: [
      { destination: 'tokens.flat.json', format: 'json/flat' } ] }
  }
});
await sd.buildAllPlatforms();
console.log('build complete');
