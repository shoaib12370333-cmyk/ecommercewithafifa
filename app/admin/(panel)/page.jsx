import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { COLLECTIONS } from "@/lib/schema";
import { getContent, getMessages } from "@/lib/store";

export default async function Dashboard() {
  await requireAdmin();
  const [content, messages] = await Promise.all([getContent(), getMessages()]);

  return (
    <>
      <h1>Dashboard</h1>
      <p className="a-help">Yahan se poori website control hoti hai. Jo save karenge wo foran website par dikhega.</p>
      <div className="a-tiles">
        <Link href="/admin/messages" className="a-card"><strong>{messages.length}</strong>Messages</Link>
        {Object.entries(COLLECTIONS).map(([key, c]) => (
          <Link key={key} href={`/admin/content/${key}`} className="a-card">
            <strong>{content[key].length}</strong>
            {c.label}
          </Link>
        ))}
      </div>
      <div className="a-card" style={{ marginTop: 20 }}>
        <h2>Shuru karne ke liye</h2>
        <p><Link href="/admin/settings">1. Email, WhatsApp aur About text likhein →</Link></p>
        <p><Link href="/admin/theme">2. Apna pasand ka color lagayein →</Link></p>
        <p><Link href="/admin/content/services">3. Services ki qeematein likhein →</Link></p>
      </div>
    </>
  );
}
