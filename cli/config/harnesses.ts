import type { Harness } from "../contracts/harness.ts";

export const HARNESSES: Record<string, Harness> = {
  claude: { base: "~/.claude", instructions: "CLAUDE.md", formats: { skill: "skills", command: "commands" }, files: ["settings.json"] },
  codex: { base: "~/.codex", instructions: "AGENTS.md", formats: { skill: "skills" }, merges: ["config.toml", "hooks.json"] },
  kiro: { base: "~/.kiro", instructions: "steering/AGENTS.md", formats: { skill: "skills" } },
  agents: { base: "~/.agents", formats: { skill: "skills" } }, // cross-agent standard; amp and codex read it too
  gemini: { base: "~/.gemini", instructions: "AGENTS.md", formats: { skill: "skills" }, merges: ["settings.json"] }, // shared with the Antigravity CLI (agy); settings.json holds raw secrets, so it is merged, never linked
  opencode: { base: "~/.config/opencode", instructions: "AGENTS.md", formats: { skill: "skill", command: "command" }, files: ["opencode.json"] },
  amp: { base: "~/.config/amp", instructions: "AGENTS.md", formats: { skill: "skills", plugin: "plugins" }, merges: ["settings.json"] }, // plugin dir scanned so self-installed plugins surface as unmanaged
  droid: { base: "~/.factory", instructions: "AGENTS.md", formats: { skill: "skills" } },
  pi: { base: "~/.pi/agent", instructions: "AGENTS.md", formats: { command: "prompts", extensions: "extensions" } }, // pi discovers shared skills directly from ~/.agents/skills
  rex: { base: "~/.config/rex", formats: {}, files: ["init.lua"] }, // not an agent harness, but same config-sync model
};
