#!/usr/bin/env node
// Build a modpack: pack each listed mod from Blockhaven-Mods with bhmod, check its
// version and the pack's game/mod-API ranges, then zip everything for players.
//
//   node tools/build.mjs [pack] [--publish] [--mods <Blockhaven-Mods checkout>] [--bhmod <Modding-Support checkout>] [--out dist]
//
// --publish also adds the pack to repository/ and rewrites repository/index.json, the
// catalog the launcher's Browse page reads. To publish a changed pack, bump its version.
//
// Output: dist/<id>-<version>.zip containing modpack.json, INSTALL.txt and
// mods/<id>-<version>.bhmod for every mod in the pack.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const doPublish = args.includes('--publish');
if (doPublish) args.splice(args.indexOf('--publish'), 1);
const opt = (name, def) => { const i = args.indexOf(name); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const find = (list, marker) => list.filter(Boolean).map((p) => path.resolve(root, p)).find((p) => fs.existsSync(path.join(p, marker)));
const modsRepo = find([opt('--mods'), process.env.BLOCKHAVEN_MODS, '../Blockhaven-Mods', '../blockhaven-mods'], 'mods');
const tools = find([opt('--bhmod'), process.env.BHMOD_HOME, '../Minecraft-2-Modding-Support', '../minecraft-2-modding-support'], 'lib/project.js');
const out = path.resolve(opt('--out', path.join(root, 'dist')));
const packName = args[0] || 'haven-unbound';
const fail = (msg) => { console.error(msg); process.exit(1); };
if (!modsRepo) fail('Could not find Blockhaven-Mods. Clone it next to this repository or pass --mods <path>.');
if (!tools) fail('Could not find Minecraft-2-Modding-Support (with npm install run). Clone it next to this repository or pass --bhmod <path>.');

const req = createRequire(path.join(tools, 'package.json'));
const { validateMod, packMod } = req('./lib/project.js');
const semver = req('semver');
const AdmZip = req('adm-zip');

const packDir = path.join(root, 'packs', packName);
const pack = JSON.parse(fs.readFileSync(path.join(packDir, 'modpack.json'), 'utf8'));
console.log(`${pack.name} ${pack.version}: ${pack.mods.length} mods`);

const problems = [];
const ids = new Set(pack.mods.map((m) => m.id));
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'bhpack-'));
const files = [];
const manifests = [];
for (const entry of pack.mods) {
  const dir = path.join(modsRepo, 'mods', entry.id);
  if (!fs.existsSync(dir)) { problems.push(`${entry.id}: not found in ${modsRepo}/mods`); continue; }
  const v = validateMod(dir);
  if (v.errors.length) { problems.push(...v.errors.map((e) => `${entry.id}: ${e}`)); continue; }
  const m = v.manifest;
  if (!semver.satisfies(m.version, entry.version)) problems.push(`${entry.id}: version ${m.version} is outside the pack's range ${entry.version}`);
  // Every mod must run on the game versions and mod API the pack promises.
  if (m.gameVersions && !semver.subset(pack.gameVersions, m.gameVersions)) problems.push(`${entry.id}: needs game ${m.gameVersions}, but the pack allows ${pack.gameVersions}`);
  if (m.modApi && !semver.subset(pack.modApi, m.modApi)) problems.push(`${entry.id}: needs mod API ${m.modApi}, but the pack allows ${pack.modApi}`);
  for (const dep of Object.keys(m.dependencies || {})) if (!ids.has(dep)) problems.push(`${entry.id}: depends on ${dep}, which is not in the pack`);
  manifests.push(m);
  files.push(packMod(dir, work).file);
}
if (problems.length) fail(`Cannot build ${pack.name}:\n${problems.map((p) => `  - ${p}`).join('\n')}`);

const zip = new AdmZip();
zip.addFile('modpack.json', fs.readFileSync(path.join(packDir, 'modpack.json')));
for (const f of files) zip.addLocalFile(f, 'mods');
const list = manifests.map((m) => `  - ${m.name} ${m.version}`).join('\n');
zip.addFile('INSTALL.txt', Buffer.from(`${pack.name} ${pack.version}
${'='.repeat(pack.name.length + pack.version.length + 1)}

${pack.description}

Needs Blockhaven ${pack.gameVersions} (mod API ${pack.modApi}).

How to install (launcher 0.2.0 or newer)
1. In the Blockhaven launcher, open Installations and choose "Import modpack".
2. Pick this zip file (no need to unzip it) and choose "Install as new installation".
3. Play. The launcher picks a compatible game version and loads the mods in dependency order.

To update later, import a newer zip of the pack and choose "Update".

Older launchers: unzip this file, create an installation on the latest release, then
in Mods choose "+ Add mods" and select every .bhmod file in the "mods" folder.

Mods in this pack
${list}
`));
fs.mkdirSync(out, { recursive: true });
const zipPath = path.join(out, `${pack.id}-${pack.version}.zip`);
zip.writeZip(zipPath);
fs.rmSync(work, { recursive: true, force: true });
console.log(`Wrote ${path.relative(root, zipPath)} (${(fs.statSync(zipPath).size / 1024).toFixed(0)} KB)`);
if (doPublish) {
  const repository = req('./lib/repository.js');
  const repoDir = path.join(root, 'repository');
  const r = repository.publish(repoDir, zipPath);
  console.log(`${r.status === 'published' ? 'Published' : 'Already published (unchanged):'} ${r.id} ${r.version}`);
  const idx = repository.writeIndex(repoDir, {
    name: 'Blockhaven-Modpacks',
    description: 'Modpacks for Minecraft 2 "Blockhaven".',
    homepage: 'https://github.com/Will-Is-Awesome/Blockhaven-Modpacks',
  });
  console.log(`Catalog: ${idx.modpacks.length} modpack(s) in repository/index.json`);
}
