import test from "node:test";
import assert from "node:assert/strict";
import { cpuPercent, uptimeLabel } from "../app/lib/metrics.mjs";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("CPU usage is relative to one core and counts kernel time", () => {
  assert.equal(cpuPercent({user: 200000, system: 50000}, 500), 50);
  assert.equal(cpuPercent({user: 500000, system: 0}, 500), 100);
});

test("uptime is not reset at midnight", () => {
  assert.equal(uptimeLabel(0), "00:00:00");
  assert.equal(uptimeLabel(90061.8), "25:01:01");
});

test("OS setup preserves the existing app and prior OS credentials", () => {
  const cwd = mkdtempSync(join(tmpdir(), "daftari-test-"));
  try {
    const run = () => execFileSync(process.execPath, [resolve("scripts/os-env.mjs")], { cwd });
    writeFileSync(join(cwd, ".env.local"), "untouched");
    run();
    const config = readFileSync(join(cwd, ".env.os"), "utf8");
    assert.match(config, /^OS_DB_PASSWORD=[0-9a-f]{48}$/m);
    assert.match(config, /^OS_ADMIN_PASSWORD=[\w-]{24}$/m);
    run();
    assert.equal(readFileSync(join(cwd, ".env.os"), "utf8"), config);
    assert.equal(readFileSync(join(cwd, ".env.local"), "utf8"), "untouched");
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
