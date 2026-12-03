import fs from "node:fs";
import os from "node:os";
import path from "node:path";

let root: string | undefined;

export function globalSetup() {
  root = fs.mkdtempSync(path.join(os.tmpdir(), "statechart-test-"));
  process.env.TMPDIR = root;
  process.env.TEMP = root;
  process.env.TMP = root;
}

export function globalTeardown() {
  if (root) fs.rmSync(root, { recursive: true, force: true });
}
