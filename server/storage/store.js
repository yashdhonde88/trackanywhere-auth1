import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IS_VERCEL = Boolean(process.env.VERCEL || process.env.VERCEL_ENV);
const DATA_DIR = IS_VERCEL
  ? path.join(os.tmpdir(), "trackanywhere-data")
  : path.resolve(__dirname, "..", "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

const DEFAULT_STORE = {
  users: [],
  vehicles: [],
  demos: []
};

let memoryStore = null;

function normalizeStore(parsed) {
  return {
    users: Array.isArray(parsed?.users) ? parsed.users : [],
    vehicles: Array.isArray(parsed?.vehicles) ? parsed.vehicles : [],
    demos: Array.isArray(parsed?.demos) ? parsed.demos : []
  };
}

export function readStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const seed = memoryStore ? normalizeStore(memoryStore) : structuredClone(DEFAULT_STORE);
      fs.writeFileSync(STORE_PATH, JSON.stringify(seed, null, 2), "utf8");
      memoryStore = seed;
      return normalizeStore(seed);
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const normalized = normalizeStore(JSON.parse(raw));
    memoryStore = normalized;
    return normalized;
  } catch {
    if (!memoryStore) {
      memoryStore = structuredClone(DEFAULT_STORE);
    }
    return normalizeStore(memoryStore);
  }
}

export function writeStore(data) {
  const normalized = normalizeStore(data);
  memoryStore = normalized;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(normalized, null, 2), "utf8");
  } catch {
    // Keep in-memory state if serverless runtime restricts disk writes
  }
}

export function newId() {
  return crypto.randomUUID();
}
