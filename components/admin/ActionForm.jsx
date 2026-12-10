"use client";
import { startTransition, useActionState, useEffect, useRef } from "react";

// A form that shows "saved" or an error message, and keeps what was typed.
export default function ActionForm({ action, children, submitLabel = "Save karein", resetOnSuccess = false }) {
  const [state, run, pending] = useActionState(action, null);
  const form = useRef(null);

  useEffect(() => {
    if (state?.ok && resetOnSuccess) form.current?.reset();
  }, [state, resetOnSuccess]);

  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => run(data));
  };

  return (
    <form ref={form} onSubmit={submit}>
      {children}
      <div className="a-foot">
        <button className="a-btn" disabled={pending}>{pending ? "Saving..." : submitLabel}</button>
        {!pending && state?.ok && <span className="a-ok" role="status">{state.ok}</span>}
        {!pending && state?.error && <span className="a-error" role="alert">{state.error}</span>}
      </div>
    </form>
  );
}
