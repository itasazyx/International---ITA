import fs from "fs/promises";
import os from "os";
import path from "path";

const memoryStore = new Map<string, unknown>();

function getUpstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

function getFileCandidates(filename: string): string[] {
  const localPath = path.join(process.cwd(), "data", filename);
  const tmpPath = path.join(os.tmpdir(), "ita-data", filename);
  return process.env.VERCEL === "1" ? [tmpPath, localPath] : [localPath, tmpPath];
}

/**
 * 3-tier serverless-safe JSON array storage:
 * 1. Upstash Redis REST (persistent cloud DB on Vercel when configured — 0 extra deps)
 * 2. Local ./data/*.json (local dev / VPS)
 * 3. /tmp/ita-data/*.json + in-memory fallback (never crashes with EROFS on Vercel)
 */
export async function readJsonArray<T>(key: string, filename: string): Promise<T[]> {
  // Tier 1: Upstash Redis REST
  const upstash = getUpstashConfig();
  if (upstash) {
    try {
      const res = await fetch(`${upstash.url}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${upstash.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const body = (await res.json()) as { result?: string | null };
        if (typeof body.result === "string" && body.result.length > 0) {
          const parsed = JSON.parse(body.result);
          if (Array.isArray(parsed)) return parsed as T[];
        }
        return [];
      }
    } catch {
      // Fall through cleanly to local/tmp/memory fallback
    }
  }

  // Tier 2 & 3: Disk (local ./data or serverless /tmp)
  for (const filePath of getFileCandidates(filename)) {
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryStore.set(key, parsed);
        return parsed as T[];
      }
    } catch {
      // Try next candidate
    }
  }

  const cached = memoryStore.get(key);
  return Array.isArray(cached) ? (cached as T[]) : [];
}

export async function writeJsonArray<T>(
  key: string,
  filename: string,
  items: T[]
): Promise<void> {
  memoryStore.set(key, items);

  // Tier 1: Upstash Redis REST
  const upstash = getUpstashConfig();
  if (upstash) {
    try {
      const res = await fetch(`${upstash.url}/set/${encodeURIComponent(key)}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstash.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(JSON.stringify(items)),
      });
      if (res.ok) return;
    } catch {
      // Fall through to disk
    }
  }

  // Tier 2 & 3: Disk (try ./data on dev/VPS, fall back cleanly to /tmp on read-only serverless)
  const payload = JSON.stringify(items, null, 2);
  for (const filePath of getFileCandidates(filename)) {
    try {
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, payload, "utf8");
      return;
    } catch {
      // Try next writable location
    }
  }
}
