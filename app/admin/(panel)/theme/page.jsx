import ThemeEditor from "@/components/admin/ThemeEditor";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/store";

export default async function ThemePage() {
  await requireAdmin();
  const { theme } = await getContent();
  return (
    <>
      <h1>Theme Color</h1>
      <p className="a-help">Color code likhein (jaise #7A2E5D) ya picker se chunein. Poori website ke rang usi hisaab se badal jayenge.</p>
      <ThemeEditor initial={theme} />
    </>
  );
}
