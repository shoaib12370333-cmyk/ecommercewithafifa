import Link from "next/link";
import AdminNav from "@/components/admin/AdminNav";
import { logout } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { getContent, storageIsTemporary } from "@/lib/store";

export default async function PanelLayout({ children }) {
  await requireAdmin();
  const { settings } = await getContent();
  return (
    <div className="admin">
      <aside className="a-side">
        <div className="a-brand">
          {settings.brandName}
          <small>Admin Panel</small>
        </div>
        <AdminNav />
        <div className="a-side-foot">
          <Link href="/">← Website Home</Link>
          <form action={logout}>
            <button>Logout</button>
          </form>
        </div>
      </aside>
      <main className="a-main">
        {storageIsTemporary() && (
          <p className="a-warning" role="alert">
            Database connected nahi hai. Jo bhi save karenge wo website restart hone par mit jayega. README mein Render wala hissa dekhein.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
