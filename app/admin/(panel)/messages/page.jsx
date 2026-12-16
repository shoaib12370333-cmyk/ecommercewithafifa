import { deleteMessage } from "@/app/admin/actions";
import DeleteButton from "@/components/admin/DeleteButton";
import { requireAdmin } from "@/lib/auth";
import { getMessages } from "@/lib/store";

export default async function MessagesPage() {
  await requireAdmin();
  const messages = await getMessages();
  return (
    <>
      <h1>Messages</h1>
      <p className="a-help">Contact form se aaye hue messages. Sabse naya upar.</p>
      {messages.length === 0 && <div className="a-card">Abhi koi message nahi aaya.</div>}
      {messages.map((m) => (
        <article key={m.id} className="a-card a-message">
          <p>
            <strong>{m.name}</strong> · <a href={`mailto:${m.email}`}>{m.email}</a>
          </p>
          <p className="a-help" style={{ marginBottom: 8 }}>
            {/* The server runs on UTC, so name the timezone. */}
            {new Date(m.date).toLocaleString("en-GB", { timeZone: "Asia/Karachi" })}
            {m.service ? ` · ${m.service}` : ""}
          </p>
          <p>{m.message}</p>
          <DeleteButton action={deleteMessage.bind(null, m.id)} />
        </article>
      ))}
    </>
  );
}
