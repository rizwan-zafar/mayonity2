export const dynamic = "force-dynamic";

import { getSettings } from "@ai-powered/invoice-intake/settings";
import { SettingsForm } from "@ai-powered/invoice-intake/components/SettingsForm";

export default async function SettingsPage() {
  const settings = await getSettings();
  return (
    <div className="px-4 py-8">
      <SettingsForm initial={settings} />
    </div>
  );
}