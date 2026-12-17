// Saves website content and contact messages.
// Online: Upstash Redis, used automatically when the UPSTASH_* variables are set.
// Without them: JSON files in the "data" folder (or in DATA_DIR, e.g. a server disk).
import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { defaultContent } from "./defaults.js";

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const KV_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const PREFIX = "ecommercewithafifa:";

// True when saved changes would be lost: Render with no database and no disk.
export const storageIsTemporary = () =>
  Boolean(process.env.RENDER) && !(KV_URL && KV_TOKEN) && !process.env.DATA_DIR;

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

async function loadContent() {
  const saved = (await read("content")) || {};
  return {
    ...defaultContent,
    ...saved,
    theme: { ...defaultContent.theme, ...saved.theme },
    settings: { ...defaultContent.settings, ...saved.settings },
  };
}

// The website content is kept in memory for a short time, so most page views do not wait
// for the database (which can be far away). A save in the admin panel replaces it at once.
const CONTENT_TTL = 30_000;
let contentCache = null; // { value, at }
let contentLoading = null; // a read that is already on its way
let contentVersion = 0; // goes up on every save, so an older read cannot overwrite a newer save

async function readContent() {
  if (contentCache && Date.now() - contentCache.at < CONTENT_TTL) return contentCache.value;
  if (!contentLoading) {
    const version = contentVersion;
    contentLoading = loadContent()
      .then((value) => {
        if (version === contentVersion) contentCache = { value, at: Date.now() };
        return value;
      })
      .catch((error) => {
        // If the database has a short problem, keep showing the last good copy.
        if (!contentCache) throw error;
        contentCache.at = Date.now() - CONTENT_TTL + 5_000; // try the database again in 5 seconds
        return contentCache.value;
      })
      .finally(() => {
        contentLoading = null;
      });
  }
  return contentLoading;
}

// Still one lookup per page view, however many components ask for content.
export const getContent = cache(readContent);

export function updateContent(change) {
  return inTurn(async () => {
    const content = structuredClone(await loadContent());
    change(content);
    await write("content", content);
    contentVersion += 1;
    contentCache = { value: content, at: Date.now() };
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
