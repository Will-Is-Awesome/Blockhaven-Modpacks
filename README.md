# Blockhaven-Modpacks

Modpacks for Minecraft 2 "Blockhaven". A modpack is a list of mods, with version
ranges, that are known to work together. The build script packs those mods into one
zip for players.

## Packs

### Haven Unbound 1.0.0 (`packs/haven-unbound`)

A "kitchen sink" pack of 16 original mods from
[Blockhaven-Mods](https://github.com/Will-Is-Awesome/Blockhaven-Mods), in the
spirit of the big all-in-one packs: you dig deeper for metals, farm and cook,
build with richer materials, pick up a little magic, then automate with machines
and travel between waystones.

Needs Blockhaven **2.3.0 or newer** (mod API 1.1).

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
1. Mine copper and tin, then make bronze tools.
2. Find wild crops and start a farm. A campfire and bandages help you get through the first nights.
3. Dig below y 28 for lumina, then build an arcane altar and wands.
4. Make brass gears for a drill rig, a cobblestone generator and a crop harvester.
5. Set waystones at your base and your outposts.

#### Installing

1. Download `haven_unbound-1.0.0.zip` (or build it, below) and unzip it.
2. In the Blockhaven launcher, create a profile that uses the latest release.
3. Open **Mods** for that profile, choose **+ Add mods**, and select every `.bhmod` file in the zip's `mods` folder.
4. Press Play.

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

## The modpack.json format

```json
{
  "schemaVersion": 1,
  "id": "haven_unbound",
  "name": "Haven Unbound",
  "version": "1.0.0",
  "description": "…",
  "gameVersions": ">=2.3.0",
  "modApi": "^1.1.0",
  "source": { "repository": "https://github.com/Will-Is-Awesome/Blockhaven-Mods", "path": "mods" },
  "mods": [{ "id": "deepvein_ores", "version": "^1.0.0" }],
  "profile": { "name": "Haven Unbound", "version": "latest-release" }
}
```

| Field | Meaning |
| --- | --- |
| `id`, `name`, `version` | The pack's identity. `version` is semver. |
| `gameVersions`, `modApi` | Semver ranges the whole pack supports. Every mod must support all of them. |
| `source` | Where the mods' source folders live. |
| `mods` | Mod ids and the versions the pack accepts. Load order comes from each mod's dependencies, not from this list. |
| `profile` | Suggested launcher profile settings. |

The launcher has no modpack support of its own yet. For now the zip is a set of
`.bhmod` files to add to a profile, and `modpack.json` inside the zip records what
the pack contains.

## License

MIT.
