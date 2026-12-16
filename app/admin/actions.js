"use server";
// Every action here (except login) checks the admin session first.
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkPassword, createSession, destroySession, requireAdmin } from "@/lib/auth";
import { COLLECTIONS, SETTINGS_GROUPS } from "@/lib/schema";
import { updateContent, updateMessages } from "@/lib/store";
import { normalizeHex } from "@/lib/theme";
import { isWebUrl, slugify } from "@/lib/utils";

const failures = new Map();
// All wrong passwords of the last 10 minutes. A visitor can fake their address, not this.
let recentFailures = [];

export async function login(_previous, formData) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const record = failures.get(ip) || { count: 0, blockedUntil: 0 };
  recentFailures = recentFailures.filter((time) => Date.now() - time < 10 * 60 * 1000);
  if (record.blockedUntil > Date.now() || recentFailures.length >= 30) {
    return { error: "Bohat zyada ghalat koshishein. Kuch minute baad try karein." };
  }

  if (!checkPassword(String(formData.get("password") || ""))) {
    recentFailures.push(Date.now());
    record.count += 1;
    if (record.count >= 5) Object.assign(record, { count: 0, blockedUntil: Date.now() + 5 * 60 * 1000 });
    failures.set(ip, record);
    return { error: "Password ghalat hai." };
  }

  failures.delete(ip);
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

async function apply(task, message = "Save ho gaya ✓") {
  try {
    await task();
  } catch (error) {
    console.error(error);
    return { error: "Save nahi hua. Database ki settings check karein (README dekhein)." };
  }
  revalidatePath("/", "layout");
  return { ok: message };
}

function readFields(fields, formData) {
  const values = {};
  for (const field of fields) {
    const value = String(formData.get(field.name) || "").replace(/\r\n/g, "\n").trim().slice(0, 20000);
    if (field.required && !value) return { error: `"${field.label}" zaroori hai.` };
    if (field.type === "url" && value && !isWebUrl(value)) {
      return { error: `"${field.label}" mein poora link likhein (https:// se shuru).` };
    }
    values[field.name] = value;
  }
  return { values };
}

export async function saveTheme(_previous, formData) {
  await requireAdmin();
  const primary = normalizeHex(formData.get("primary"));
  const accent = normalizeHex(formData.get("accent"));
  if (!primary || !accent) return { error: "Color code sahi nahi. Misal: #7A2E5D" };
  return apply(
    () => updateContent((content) => { content.theme = { primary, accent }; }),
    "Naya color poori website par lag gaya ✓",
  );
}

export async function saveSettings(_previous, formData) {
  await requireAdmin();
  const { values, error } = readFields(SETTINGS_GROUPS.flatMap((g) => g.fields), formData);
  if (error) return { error };
  return apply(() => updateContent((content) => { Object.assign(content.settings, values); }));
}

export async function saveItem(collection, id, _previous, formData) {
  await requireAdmin();
  if (!Object.hasOwn(COLLECTIONS, collection)) return { error: "Ghalat section." };
  const schema = COLLECTIONS[collection];
  const { values, error } = readFields(schema.fields, formData);
  if (error) return { error };

  return apply(
    () =>
      updateContent((content) => {
        const list = content[collection];
        if (id) {
          const existing = list.find((item) => item.id === id);
          if (existing) Object.assign(existing, values);
          return;
        }
        const item = { id: randomUUID(), ...values };
        if (schema.hasSlug) {
          const base = slugify(values[schema.titleKey]) || "item";
          let slug = base;
          for (let n = 2; list.some((x) => x.slug === slug); n++) slug = `${base}-${n}`;
          item.slug = slug;
        }
        list.push(item);
      }),
    id ? "Save ho gaya ✓" : "Add ho gaya ✓",
  );
}

export async function deleteItem(collection, id) {
  await requireAdmin();
  if (!Object.hasOwn(COLLECTIONS, collection)) return;
  await updateContent((content) => {
    content[collection] = content[collection].filter((item) => item.id !== id);
  });
  revalidatePath("/", "layout");
}

export async function moveItem(collection, id, step) {
  await requireAdmin();
  if (!Object.hasOwn(COLLECTIONS, collection)) return;
  await updateContent((content) => {
    const list = content[collection];
    const from = list.findIndex((item) => item.id === id);
    const to = from + (step < 0 ? -1 : 1);
    if (from < 0 || to < 0 || to >= list.length) return;
    [list[from], list[to]] = [list[to], list[from]];
  });
  revalidatePath("/", "layout");
}

export async function deleteMessage(id) {
  await requireAdmin();
  await updateMessages((list) => list.filter((m) => m.id !== id));
  revalidatePath("/admin", "layout");
}
