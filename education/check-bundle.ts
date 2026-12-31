import assert from "node:assert/strict";
import { appendFile, copyFile, mkdtemp, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { verifyPassportBundle } from "../packages/cli/src/passport.js";

const root = await mkdtemp(join(tmpdir(), "qedra-lab-"));
try {
  const source = await verifyPassportBundle(process.cwd());
  assert.equal(source.status, "VERIFIED", "Run pnpm demo first");
  await mkdir(join(root, "evidence"));
  await mkdir(join(root, "constitutions"));
  for (const path of [
    "evidence/passport.json",
    "evidence/passport.html",
    ...source.artifactChecks.map((check) => check.path),
  ]) {
    if (path !== "constitutions/qedra.yaml")
      assert.match(path, /^evidence\/[a-z0-9-]+\.(json|diff|html)$/);
    await copyFile(path, join(root, path));
  }
  const path = "evidence/recorded-change-set.json";
  const target = join(root, path);
  const before = await verifyPassportBundle(root);
  assert.equal(before.status, "VERIFIED");
  console.log(before.status);
  await appendFile(target, "\n");
  const changed = await verifyPassportBundle(root);
  assert.equal(changed.status, "INVALID");
  assert.ok(
    changed.artifactChecks.some((check) => check.path === path && !check.valid),
  );
  console.log(changed.status);
  await copyFile(path, target);
  const restored = await verifyPassportBundle(root);
  assert.equal(restored.status, "VERIFIED");
  console.log(restored.status);
} finally {
  await rm(root, { recursive: true, force: true });
}
