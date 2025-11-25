import { ProfileClient } from "./_components/ProfileClient";

export default function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-4xl p-6 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Profil</h1>
        <p className="text-sm text-neutral-600">
          Verwalten Sie Ihre persönlichen Daten, Rolle und Sicherheitsoptionen.
        </p>
      </div>
      <ProfileClient />
    </div>
  );
}
