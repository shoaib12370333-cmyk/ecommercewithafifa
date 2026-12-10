"use client";
import { useState } from "react";

export default function DeleteButton({ action }) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button type="button" className="a-btn ghost danger" onClick={() => setAsking(true)}>
        Delete
      </button>
    );
  }
  return (
    <form action={action} className="a-confirm">
      <span>Pakka delete karna hai?</span>
      <button className="a-btn danger-solid">Haan, delete</button>
      <button type="button" className="a-btn ghost" onClick={() => setAsking(false)}>Nahi</button>
    </form>
  );
}
