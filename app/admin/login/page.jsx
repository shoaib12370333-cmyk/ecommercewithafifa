import Link from "next/link";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { adminConfigured, isAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="a-login">
      <div className="a-login-card">
        <h1>Admin Panel</h1>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p>
            Admin password abhi set nahi hai. Terminal mein <code>npm run setup</code> chalayein, phir website dobara start karein.
          </p>
        )}
        <p className="a-back">
          <Link href="/">← Website Home</Link>
        </p>
      </div>
    </div>
  );
}
