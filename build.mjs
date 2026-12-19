import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const file = name => fileURLToPath(new URL(name, import.meta.url));
const [template, effects, panorama] = await Promise.all([
  readFile(file('src/scene.html'), 'utf8'),
  readFile(file('src/stardust.js'), 'utf8'),
  readFile(file('src/fjord.webp'))
]);
const html = template.replace('/* STARDUST */', () => effects)
  .replace('PANORAMA_DATA', panorama.toString('base64'));
new Script(html.split('<script>')[1].split('</script>')[0]);
await writeFile(file('index.html'), html);
console.log('Built index.html', Buffer.byteLength(html), 'bytes');
