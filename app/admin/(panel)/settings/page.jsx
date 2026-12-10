import { saveSettings } from "@/app/admin/actions";
import ActionForm from "@/components/admin/ActionForm";
import Fields from "@/components/admin/Fields";
import { requireAdmin } from "@/lib/auth";
import { SETTINGS_GROUPS } from "@/lib/schema";
import { getContent } from "@/lib/store";

export default async function SettingsPage() {
  await requireAdmin();
  const { settings } = await getContent();
  return (
    <>
      <h1>Website Settings</h1>
      <p className="a-help">Naam, home page ka text, contact aur social links.</p>
      <ActionForm action={saveSettings}>
        {SETTINGS_GROUPS.map((group) => (
          <section key={group.title} className="a-card">
            <h2>{group.title}</h2>
            <Fields fields={group.fields} values={settings} />
          </section>
        ))}
      </ActionForm>
    </>
  );
}
