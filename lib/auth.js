// Admin login: password from .env.local, signed cookie for the session.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "afifa_admin";
const WEEK = 60 * 60 * 24 * 7;

export const adminConfigured = () => (process.env.ADMIN_PASSWORD || "").length >= 8;

const sign = (value) =>
  createHmac("sha256", `${process.env.SESSION_SECRET || ""}:${process.env.ADMIN_PASSWORD}`)
    .update(value)
    .digest("hex");

function same(a, b) {
  const hash = (v) => createHash("sha256").update(v).digest();
  return timingSafeEqual(hash(a), hash(b));
}

export function checkPassword(input) {
  return adminConfigured() && same(input, process.env.ADMIN_PASSWORD);
}

export async function createSession() {
  const expires = String(Date.now() + WEEK * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: WEEK,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !adminConfigured()) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return same(signature, sign(expires));
}

// Call this in every admin page and every admin action.
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
