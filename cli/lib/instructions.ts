import * as fs from "node:fs";
import * as path from "node:path";
import { HARNESSES } from "../config/harnesses.ts";
import { REPO } from "../config/paths.ts";
import { files, paths, symlink } from "../utils/fs.ts";

export function instructionFiles(root = REPO, harnesses = HARNESSES) {
  const shared = path.join(root, "harnesses", "AGENTS.md");
  const baseText = fs.readFileSync(shared, "utf8");
  return Object.entries(harnesses).flatMap(([harness, { base, instructions }]) => {
    if (!instructions) return [];
    const extra = files.readText(path.join(root, "harnesses", harness, "AGENTS.md")).trim();
    const src = extra ? path.join(root, ".generated", harness, "AGENTS.md") : shared;
    const content = extra ? `${baseText.trimEnd()}\n\n${extra}\n` : baseText;
    const live = path.join(paths.untilde(base), instructions);
    return [{
      harness,
      file: instructions,
      live,
      synced: symlink.target(live) === src && files.readText(live) === content,
      install() {
        const target = symlink.target(live);
        if (target === null && fs.existsSync(live)) return false;
        if (target && !path.resolve(path.dirname(live), target).startsWith(root + path.sep)) return false;
        if (extra) files.writeText(src, content);
        symlink.ensure(src, live);
        return true;
      },
    }];
  });
}
