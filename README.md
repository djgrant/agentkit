# agentkit

Personal coding harness config and skills directory + CLI to keep them in sync.

## CLI

The CLI is exposed through [`pok`](https://github.com/djgrant/pok):

```bash
pok view    # show mcp servers and missing secrets
pok drift   # compare this repo with live harness config
pok sync    # interactively reconcile live config with this repo
pok skills add vercel-labs/agent-skills # install skills into vendor/ (gitignored)
ak skills list            # list authored and vendored skills
ak skills remove web-design-guidelines # delete a vendored skill and its harness links
ak mcp list               # show declared servers and which are in the current project
ak mcp add context7       # add a declared MCP server to the current project
ak mcp remove context7    # remove it from the current project
```

The `ak mcp` commands merge project-local servers into `.mcp.json`, including
declarations disabled from global sync. Existing unrelated servers are preserved.

## Shared instructions

Edit [AGENTS.md](AGENTS.md) for rules that apply to every coding harness.
Add harness-specific rules to `harnesses/<name>/AGENTS.md`, for example
[harnesses/amp/AGENTS.md](harnesses/amp/AGENTS.md). Run `pok sync` after editing
either file, then `pok drift` to check the result.

Without additions, sync links the shared file directly. With additions, sync
appends them to the shared text in `.generated/` and links the result. Claude
reads `CLAUDE.md`, Kiro reads `steering/AGENTS.md`, and the others read
`AGENTS.md`. Sync skips existing instructions outside Agentkit's control.

## Config files

Most harness config is symlinked straight from this repo into the harness. Files
a harness *writes back to* are merged instead, because linking them would drag
machine-local state — trusted project paths, hook hashes, dismissed notices —
into version control. `harnesses/codex/config.toml` is one: the repo holds the settings it
owns, and `pok sync` merges those over the live file, leaving every key the
template doesn't name in place. `pok drift` warns if a home path ever appears in
a merged template, which is the signature of live state leaking back in.

JSON files merge too, with ownership following the template's shape: objects
recurse, leaves replace. `harnesses/codex/hooks.json` and `harnesses/gemini/settings.json` use this
to own a single hook event each (keeping third-party installers from planting
hooks there) while the live files keep their machine-local and secret-bearing
keys out of git.

Add shared Amp settings to [harnesses/amp/settings.json](harnesses/amp/settings.json).
It starts empty so local preferences stay local. Define Amp MCP servers in
`mcp/servers.json` alongside the other harnesses' servers.

When `pok sync` leaves a self-installed entry alone, it records that decision in
`unmanaged.json` so later sync and drift runs do not ask again. MCP
exceptions are similarly recorded under `unmanaged` in `mcp/servers.json`.

## Layout

- [`skills`](skills): shared skills. Put harness-specific skills in `harnesses/<name>/skills/`.
- [`mcp`](mcp): server definitions and the ignored `secrets.env` file
- `vendor`: third-party skills installed by `pok skills add` under `vendor/<scope>/skill/`, outside version control
- [`harnesses`](harnesses): per-harness config, instructions and extensions
- [`tools`](tools): tools for running and managing sessions. `pok sync` links [Rex's config](tools/rex/init.lua) into `~/.config/rex/`.
- [`harnesses/claude/mods`](harnesses/claude/mods): Claude Code mods, loaded through `CLAUDE_CODE_PLUGIN_DIRS` in `harnesses/claude/settings.json`
  - `/fixup <instructions>` rewrites the last completed assistant message in place. The model sees only the revision; the original stays above a compaction marker in the transcript file. `fixup-swap` is its other half: Claude Code won't let a plugin answer a compaction it started itself
- [`harnesses/pi/extensions`](harnesses/pi/extensions): user-level Pi extensions, symlinked into `~/.pi/agent/extensions` by `pok sync`
  - `/fixup <instructions>` revises the last completed assistant message and installs the revision on a new active branch; the original remains available in Pi's session tree


## License

[MIT](LICENSE)
