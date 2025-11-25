import { SettingsClient } from "./_components/SettingsClient";

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-6 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-neutral-600">
          Organisations-, Rollen-, Benutzer-, Integrations-, Benachrichtigungs- und Zahlungs-Einstellungen.
        </p>
      </div>
      <SettingsClient />
    </div>
  );
}
