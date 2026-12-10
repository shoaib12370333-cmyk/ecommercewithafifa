"use server";
import { randomUUID } from "node:crypto";
import { updateMessages } from "@/lib/store";

export async function sendMessage(_previous, formData) {
  const get = (name, max) => String(formData.get(name) || "").trim().slice(0, max);
  const done = { ok: "Thank you! Your message has been received. I will reply soon." };

  // Hidden field: only spam bots fill it in.
  if (get("company_site", 200)) return done;

  const message = {
    id: randomUUID(),
    date: new Date().toISOString(),
    name: get("name", 100),
    email: get("email", 200),
    service: get("service", 100),
    message: get("message", 3000),
  };

  if (!message.name || !message.message) return { error: "Please enter your name and a message." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email)) return { error: "Please enter a valid email address." };

  try {
    await updateMessages((list) => [message, ...list].slice(0, 500));
  } catch (error) {
    console.error(error);
    return { error: "Sorry, your message could not be sent. Please try again later." };
  }
  return done;
}
