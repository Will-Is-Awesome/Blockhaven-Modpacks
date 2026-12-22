# Blockhaven-Modpacks

Modpacks for Minecraft 2 "Blockhaven". A modpack is a list of mods, with version
ranges, that are known to work together. The build script packs those mods into one
zip for players.

## Packs

### Haven Unbound 3.0.0 (`packs/haven-unbound`)

A "kitchen sink" pack of 16 original mods from
[Blockhaven-Mods](https://github.com/Will-Is-Awesome/Blockhaven-Mods), in the
spirit of the big all-in-one packs: you dig for zinc and make brass, farm and cook,
build with richer materials, pick up a little magic, then automate with machines
and travel between waystones. The mods add only what the game does not have, and
use the game's own metals, crops and stones.

Needs Blockhaven **2.6 or newer** (mod API 2.0), and works alone or with friends on a server. Every mod in it is version 3.0.0.

| Theme | Mods |
| --- | --- |
| Metals and tools | Deepvein Ores, Forgewright Arsenal |
| Farming and food | Hearthside Kitchen, Survivalist's Kit |
| Building | Mason's Palette, Timberwright, Compact Blocks, Builder's Wand, Lumen & Lantern |
| World | Verdant Wilds |
| Magic | Runic Arcana |
| Tech | Brassworks Engineering |
| Getting around | Wayfarer Stones, Lift Blocks, Cartographer |
| Quality of life | Feller & Vein |

A suggested path through the pack:
1. Mine copper and zinc ore (zinc sits with the copper, y 115 to 195), smelt them, and make brass for brass tools.
2. Find wild berry bushes in the forests and start a farm. A campfire and bandages help you get through the first nights.
3. Dig down to y 8 to 36 for lumina, then build an arcane altar and wands.
4. Make brass gears for a drill rig, a cobblestone generator and a crop harvester.
5. Set waystones at your base and your outposts.

#### Versions

| Pack | Game | Mods |
| --- | --- | --- |
| 3.0.0 | 2.6 or newer (mod API 2.0) | the 16 mods at 3.0.0 |
| 2.1.0, 2.1.1 | 2.5.1 to 2.5.x (mod API 1.4) | 12 mods at 2.1.x, 4 at 2.0.0 |
| 2.0.0 | 2.5.0 (mod API 1.3) | the 16 mods at 2.0.0 |
| 1.0.0 | 2.3 and 2.4 (mod API 1.1) | the 16 mods at 1.0.0 |

All versions stay in the catalog. The launcher installs the one that fits the
installation's game version: pack 3.0.0 on game 2.6, pack 2.1.1 on game 2.5.3, pack 1.0.0 on game 2.3 or 2.4.

#### Installing

**From the launcher (0.3.0 or newer):** open **Browse › Modpacks** and choose **Install** on Haven Unbound. The launcher downloads it from this repository and creates a "Haven Unbound" installation.

**From a file (0.2.0 or newer):**

1. Download `repository/modpacks/haven_unbound/haven_unbound-3.0.0.zip` (game 2.6), `haven_unbound-2.1.1.zip` (game 2.5.1 to 2.5.x) or `haven_unbound-1.0.0.zip` (game 2.3 and 2.4), or build it (see below). There's no need to unzip it.
2. In the Blockhaven launcher, go to **Installations › Import modpack** and choose the zip.
3. Choose **Install as new installation**. The launcher picks a game version that can run the pack and creates a "Haven Unbound" installation.
4. Press Play.

To update, import a newer zip of the pack: choose **Update** in the import dialog, or **Mods › Update pack…**. Mods you added yourself, and pack mods you turned off, are left as they are.

With an older launcher, unzip the file, create an installation on the latest release, and add every `.bhmod` from the zip's `mods` folder with **Mods › + Add mods**.

## Building a pack

You need Node.js 18 or newer and three repositories checked out side by side:
- this one
- [Blockhaven-Mods](https://github.com/Will-Is-Awesome/Blockhaven-Mods)
- [Minecraft-2-Modding-Support](https://github.com/Will-Is-Awesome/Minecraft-2-Modding-Support), with `npm install` run in it once

Then:

```bash
node tools/build.mjs                  # builds haven-unbound into dist/
node tools/build.mjs haven-unbound --mods ../Blockhaven-Mods --bhmod ../Minecraft-2-Modding-Support
```

Before writing the zip, the script checks each mod in the pack:
- it validates with bhmod
- its version is inside the pack's range
- it supports every game version and mod API version the pack allows
- its required dependencies are also in the pack

### Publishing

```bash
node tools/build.mjs --publish
```

This adds the built pack to `repository/` and rewrites `repository/index.json`. That catalog is what
the launcher's **Browse › Modpacks** reads from this repository's `main` branch. A published pack
version never changes, so bump `version` in `modpack.json` before publishing changes.

## The modpack.json format

```json
{
  "schemaVersion": 1,
  "id": "haven_unbound",
  "name": "Haven Unbound",
  "version": "2.0.0",
  "description": "…",
  "gameVersions": ">=2.5.0-snapshot.7",
  "modApi": "^1.3.0",
  "source": { "repository": "https://github.com/Will-Is-Awesome/Blockhaven-Mods", "path": "mods" },
  "mods": [{ "id": "deepvein_ores", "version": "^2.0.0" }],
  "profile": { "name": "Haven Unbound", "version": "latest-release" }
}
```

| Field | Meaning |
| --- | --- |
| `id`, `name`, `version` | The pack's identity. `version` is semver. |
| `gameVersions`, `modApi` | Semver ranges the whole pack supports. Every mod must support all of them. |
| `source` | Where the mods' source folders live. |
| `mods` | Mod ids and the versions the pack accepts. Load order comes from each mod's dependencies, not from this list. |
| `profile` | Settings for the installation the launcher creates: `name`, `version` (`latest-release` or a version id), `icon`, `memoryMb`. |

The launcher reads this file when importing a pack. The full format, and how
installing, updating and exporting work, is in the launcher's
[docs/modpack-format.md](https://github.com/Will-Is-Awesome/Minecraft-2-Launcher/blob/main/docs/modpack-format.md).
The launcher can also export any installation as a pack in this format.

## License

MIT.
