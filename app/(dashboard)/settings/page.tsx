export default function SettingsPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Workspace Settings</h1>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>Theme mode (dark/light/system)</li>
        <li>Notification preferences (email + in-app)</li>
        <li>Privacy and security controls</li>
        <li>Rate-limit and API usage preferences</li>
      </ul>
    </section>
  );
}
