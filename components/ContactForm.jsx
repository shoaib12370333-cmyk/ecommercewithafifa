"use client";
import { startTransition, useActionState } from "react";
import { sendMessage } from "@/app/(site)/contact/actions";

export default function ContactForm({ services }) {
  const [state, action, pending] = useActionState(sendMessage, null);

  if (state?.ok) return <p className="notice ok" role="status">{state.ok}</p>;

  // Submitting this way keeps what the visitor typed if there is an error.
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  };

  return (
    <form className="form" onSubmit={submit}>
      <label className="field">
        Your name
        <input name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label className="field">
        Service you need
        <select name="service" defaultValue="">
          <option value="">Not sure yet</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="field">
        Message
        <textarea name="message" rows={5} required maxLength={3000} />
      </label>
      <input className="trap" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state?.error && <p className="notice error" role="alert">{state.error}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? "Sending..." : "Send message"}</button>
    </form>
  );
}
