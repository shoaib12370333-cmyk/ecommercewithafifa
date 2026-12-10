import { notFound } from "next/navigation";
import { deleteItem, moveItem, saveItem } from "@/app/admin/actions";
import ActionForm from "@/components/admin/ActionForm";
import DeleteButton from "@/components/admin/DeleteButton";
import Fields from "@/components/admin/Fields";
import { requireAdmin } from "@/lib/auth";
import { COLLECTIONS } from "@/lib/schema";
import { getContent } from "@/lib/store";

export default async function CollectionPage({ params }) {
  await requireAdmin();
  const { collection } = await params;
  if (!Object.hasOwn(COLLECTIONS, collection)) notFound();
  const schema = COLLECTIONS[collection];
  const items = (await getContent())[collection];
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div key={collection}>
      <h1>{schema.label}</h1>
      <p className="a-help">{schema.help}</p>

      <details className="a-card" open={items.length === 0}>
        <summary>+ Naya {schema.singular} add karein</summary>
        <ActionForm action={saveItem.bind(null, collection, "")} submitLabel="Add karein" resetOnSuccess>
          <Fields fields={schema.fields} values={{ date: today }} />
        </ActionForm>
      </details>

      {items.map((item, i) => (
        <details key={item.id} className="a-card">
          <summary>{item[schema.titleKey]}</summary>
          <ActionForm action={saveItem.bind(null, collection, item.id)}>
            <Fields fields={schema.fields} values={item} />
          </ActionForm>
          <div className="a-row">
            <form action={moveItem.bind(null, collection, item.id, -1)}>
              <button className="a-btn ghost" disabled={i === 0}>↑ Upar</button>
            </form>
            <form action={moveItem.bind(null, collection, item.id, 1)}>
              <button className="a-btn ghost" disabled={i === items.length - 1}>↓ Neeche</button>
            </form>
            <DeleteButton action={deleteItem.bind(null, collection, item.id)} />
          </div>
        </details>
      ))}
    </div>
  );
}
