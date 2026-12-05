import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const template = path.join(root, 'dist/index.html');
const serverBuild = path.join(root, 'dist-ssr');
const placeholder = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(serverBuild, 'entry-server.js')).href);
const html = await readFile(template, 'utf8');
if (!html.includes(placeholder)) throw new Error(`${template} has no empty root element to fill`);
await writeFile(template, html.replace(placeholder, () => `<div id="root">${render()}</div>`));
await rm(serverBuild, { recursive: true, force: true });
