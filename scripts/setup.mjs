// Creates .env.local with a random admin password (only if it does not exist yet).
import { existsSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

if (existsSync(".env.local")) {
  console.log(".env.local pehle se maujood hai, kuch nahi badla.");
} else {
  writeFileSync(
    ".env.local",
    `ADMIN_PASSWORD=${randomBytes(9).toString("base64url")}\nSESSION_SECRET=${randomBytes(32).toString("hex")}\n`,
  );
  console.log(".env.local ban gayi. Admin password us file ke andar ADMIN_PASSWORD mein hai.");
}
