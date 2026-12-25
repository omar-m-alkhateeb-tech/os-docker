import { setTimeout as delay } from "node:timers/promises";

// Both cpuUsage counters are microseconds. 100% means one busy CPU core.
export function cpuPercent(usage, elapsedMs) {
  return (usage.user + usage.system) / (elapsedMs * 1000) * 100;
}

export function uptimeLabel(seconds) {
  return [seconds / 3600, (seconds / 60) % 60, seconds % 60]
    .map((n) => String(Math.floor(n)).padStart(2, "0"))
    .join(":");
}

export async function sampleProcess() {
  const start = performance.now();
  const first = process.cpuUsage();
  await delay(500);
  const cpu = cpuPercent(process.cpuUsage(first), performance.now() - start);
  return {
    cpu: cpu.toFixed(1) + "%",
    memory: (process.memoryUsage.rss() / 1024 ** 2).toFixed(1) + " MiB",
    uptime: uptimeLabel(process.uptime()),
    pid: String(process.pid),
  };
}
