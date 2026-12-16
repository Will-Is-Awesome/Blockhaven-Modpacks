# Blockhaven-Modpacks

Modpack definitions for Block Haven and the catalog the launcher's Browse > Modpacks reads. One
pack so far: Haven Unbound (`packs/haven-unbound`), which lists the 16 mods from Blockhaven-Mods.

## Commands

Needs checkouts of Blockhaven-Mods and Minecraft-2-Modding-Support (with `npm install` run) beside
this one.

```bash
node tools/build.mjs              # build and check the pack into dist/
node tools/build.mjs --publish    # also add it to repository/
```

The build checks every mod in the pack: valid, inside the pack's version range, supports the pack's
game and mod API versions, dependencies present.

## Publishing

Once a change to `repository/` is merged to `main`, players get it. A published pack version never
changes; bump `version` in `modpack.json` first. The pack needs the mod versions it names to be
published in Blockhaven-Mods, so merge that repository first or together. Pack 1.0.0 serves game
2.4.0, 2.0.0 serves game 2.5.0 and 2.1.x serves game 2.5.1 to 2.5.x (2.1.1 carries the 2.1.1 mod fixes); keep them all.
Pack 3.0.0 (game 2.6 and newer, mod API 2.0, multiplayer) is in `packs/` but not published: it and
the 3.0.0 mods are published when game 2.6 is released.
`packs/haven-unbound/modpack.json` holds only the newest version; older ones live on in
`repository/`. The pack names a mod range per mod: `^3.0.0` for all 16 in pack 3.0.0 (2.1.x named `^2.1.0`, and
`^2.0.0` for the four mods that stayed at 2.0.0).

## The whole project

This repository is one of six. The shared picture (how they fit, where things stand, what is
parked, decisions made and why) is in the game repository: [docs/handoff.md](https://github.com/Will-Is-Awesome/Minecraft-2/blob/main/docs/handoff.md).
Read it when a task touches more than this repository.

## Working with the owner

- Open a pull request only when asked. Never create releases or tags by hand unless asked.
- Don't watch or subscribe to pull requests; the owner reports problems.
- Merging to `main` can publish to players (see "Publishing" above). Say so before asking for a merge.
- When you settle something the owner didn't decide, list it in your final message as a ruling,
  with what it costs if wrong, and list what you did not verify.
- All art, names and content are original. Never recreate a specific existing game's content.
- No AI model names in commits, code or docs.

## Keep this file current

This file and `docs/handoff.md` in the game repository are how the next session learns the
project. In the same pull request as your work, update this file when commands, layout, publishing
steps or pitfalls here change, and update the handoff's "Where things stand", "Parked" and
"Decisions" sections when a version ships, something is parked or picked up, or a decision is made.
Keep both short: state facts that will still be true next month, link to docs for detail, and
delete what stopped being true.
