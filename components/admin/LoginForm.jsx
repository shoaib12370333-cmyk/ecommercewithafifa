"use client";
import { login } from "@/app/admin/actions";
import ActionForm from "./ActionForm";

export default function LoginForm() {
  return (
    <ActionForm action={login} submitLabel="Login">
      <label className="a-field">
        Password
        <input type="password" name="password" required autoComplete="current-password" />
      </label>
    </ActionForm>
  );
}
