// Saves website content and contact messages.
// On your computer or a normal server: JSON files in the "data" folder.
// On Vercel: Upstash Redis, used automatically when the KV_* variables are set.
import { promises as fs } from "node:fs";
import path from "node:path";
import { defaultContent } from "./defaults.js";

const DATA_DIR = path.join(process.cwd(), "data");
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PREFIX = "ecommercewithafifa:";

async function redis(command) {
  const res = await fetch(KV_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${KV_TOKEN}` },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Database error ${res.status}`);
  return (await res.json()).result;
}

async function read(key) {
  if (KV_URL && KV_TOKEN) {
    const raw = await redis(["GET", PREFIX + key]);
    return raw ? JSON.parse(raw) : null;
  }
  try {
    return JSON.parse(await fs.readFile(path.join(DATA_DIR, `${key}.json`), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

async function write(key, value) {
  if (KV_URL && KV_TOKEN) {
    await redis(["SET", PREFIX + key, JSON.stringify(value)]);
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, `${key}.json`);
  await fs.writeFile(`${file}.tmp`, JSON.stringify(value, null, 2));
  await fs.rename(`${file}.tmp`, file);
}

// One write at a time, so two saves cannot overwrite each other.
let queue = Promise.resolve();
function inTurn(task) {
  const run = queue.then(task);
  queue = run.catch(() => {});
  return run;
}

export async function getContent() {
  const saved = (await read("content")) || {};
  return {
    ...defaultContent,
    ...saved,
    theme: { ...defaultContent.theme, ...saved.theme },
    settings: { ...defaultContent.settings, ...saved.settings },
  };
}

export function updateContent(change) {
  return inTurn(async () => {
    const content = structuredClone(await getContent());
    change(content);
    await write("content", content);
  });
}

export async function getMessages() {
  return (await read("messages")) || [];
}

export function updateMessages(change) {
  return inTurn(async () => {
    await write("messages", change(await getMessages()));
  });
}
