// Apply the Graphite Vue controls to an extracted copy of the desktop web UI.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const directory = process.argv[2];
if (!directory) throw new Error('Pass the extracted webview/assets/async directory.');

function asset(name, expected) {
  const path = join(directory, name);
  const data = readFileSync(path);
  if (createHash('sha256').update(data).digest('hex') !== expected) {
    throw new Error('Expected an unmodified ChatGPT 26.1218.102019 asset: ' + name);
  }
  return { path, text: data.toString('utf8') };
}

const picker = asset('950469.01942da596.js',
  'cc4be64bab2a37e2dfa44b0c7b14b697c4e1d19b9e13c9982c14b8f36b5362c4');
const bubbles = asset('7132d46ae795.css',
  '2286756761f603adfaccf56f8cb3a4d4df2d1ea1ef5b2f3a4b8c4771f9c2277f');
const css = readFileSync(new URL('./user-message.css', import.meta.url), 'utf8');
const preset = readFileSync(new URL('../graphite-vue.txt', import.meta.url), 'utf8').trim();
const { theme, codeThemeId } = JSON.parse(preset.replace(/^codex-theme-v1:/, ''));
const item = '{id:"graphite-vue",label:"Graphite Vue"}';
const selected = [
  'M==="dark"',
  ...['accent', 'surface', 'ink'].map(key =>
    'z.' + key + '?.toLowerCase()===' + JSON.stringify(theme[key].toLowerCase())),
  'F.id===' + JSON.stringify(codeThemeId)
].join('&&');

function edit(before, after) {
  if (picker.text.split(before).length !== 2) throw new Error('Unexpected picker layout');
  picker.text = picker.text.replace(before, () => after);
}

// Keep the app's native preset import and normal theme selection paths.
edit('codeThemes:A,selectedCodeTheme:F,theme:z,variant:M,onSelect:e=>{G(e).catch(',
  'codeThemes:M==="dark"?[' + item + ',...A]:A,selectedCodeTheme:' + selected +
  '?' + item + ':F,theme:z,variant:M,onSelect:e=>{(e==="graphite-vue"?N(' +
  JSON.stringify(preset) + '):G(e)).catch(');
edit('let t=ew.$(e.id,o,"electron");',
  'let t=e.id==="graphite-vue"?' + JSON.stringify(theme) + ':ew.$(e.id,o,"electron");');
edit('function e4(e){let{id:t}=e;return t===f.yc.CODEX}',
  'function e4(e){let{id:t}=e;return t===f.yc.CODEX||t==="graphite-vue"}');

writeFileSync(picker.path, picker.text);
writeFileSync(bubbles.path, bubbles.text + css);
