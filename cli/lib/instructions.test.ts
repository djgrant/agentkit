import { afterEach, beforeEach, expect, test } from "bun:test";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { HARNESSES } from "../config/harnesses.ts";
import { files } from "../utils/fs.ts";
import { instructionFiles } from "./instructions.ts";

let tmp: string;
let root: string;
beforeEach(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "agentkit-"));
  root = path.join(tmp, "repo");
  files.writeText(path.join(root, "harnesses/AGENTS.md"), "Shared\n");
});
afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));

const scan = () => instructionFiles(root, {
  amp: { ...HARNESSES.amp, base: path.join(tmp, "amp") },
  claude: { ...HARNESSES.claude, base: path.join(tmp, "claude") },
});

test("sync appends only the matching harness rules and detects changes to either source", () => {
  const extra = path.join(root, "harnesses/amp/AGENTS.md");
  files.writeText(extra, "Amp only\n");
  for (const entry of scan()) expect(entry.install()).toBe(true);
  const [amp, claude] = scan();
  expect(amp.synced).toBe(true);
  expect(files.readText(amp.live)).toBe("Shared\n\nAmp only\n");
  expect(files.readText(path.join(tmp, "claude/CLAUDE.md"))).toBe("Shared\n");
  files.writeText(path.join(root, "harnesses/AGENTS.md"), "Updated\n");
  expect(scan()[0].synced).toBe(false);
  scan()[0].install();
  expect(files.readText(amp.live)).toBe("Updated\n\nAmp only\n");
  fs.unlinkSync(extra);
  expect(scan()[0].synced).toBe(false);
  scan()[0].install();
  expect(files.readText(amp.live)).toBe(files.readText(claude.live));
});

test("each harness switches from shared instructions to its own additions on sync", () => {
  const harnesses = Object.fromEntries(Object.entries(HARNESSES).map(([name, config]) =>
    [name, { ...config, base: path.join(tmp, name) }],
  ));
  for (const { harness, live, install } of instructionFiles(root, harnesses)) {
    const extra = path.join(root, "harnesses", harness, "AGENTS.md");
    files.writeText(extra, "");
    expect(install()).toBe(true);
    expect(files.readText(live)).toBe("Shared\n");
    files.writeText(extra, `${harness} only`);
  }
  for (const entry of instructionFiles(root, harnesses)) {
    expect(entry.synced).toBe(false);
    expect(entry.install()).toBe(true);
    expect(files.readText(entry.live)).toBe(`Shared\n\n${entry.harness} only\n`);
  }
  expect(files.readText(path.join(root, "harnesses/AGENTS.md"))).toBe("Shared\n");
});

test("sync leaves personal instructions intact", () => {
  const [amp] = scan();
  files.writeText(amp.live, "Personal");
  expect(amp.install()).toBe(false);
  expect(files.readText(amp.live)).toBe("Personal");
});
