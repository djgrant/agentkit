import * as path from "node:path";

export const REPO = path.resolve(import.meta.dir, "../..");
export const VENDOR = path.join(REPO, "vendor");
export const HARNESSES_DIR = path.join(REPO, "harnesses");
export const SERVERS_FILE = path.join(REPO, "mcp/servers.json");
export const SECRETS_FILE = path.join(REPO, "mcp/secrets.env");
export const UNMANAGED_FILE = path.join(import.meta.dir, "unmanaged.json");

export function authoredDir(scope: string, format: string) {
  const dir = format === "skill" ? "skills" : format;
  return scope === "common" ? path.join(REPO, dir) : path.join(HARNESSES_DIR, scope, dir);
}
