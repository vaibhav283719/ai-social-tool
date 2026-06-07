import { getDemoUser } from "@/lib/demo-store";

export default function ProfilePage() {
  const user = getDemoUser();
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Profile Settings</h1>
      <p>Email: {user.email}</p>
      <p>Notifications, privacy controls, and API key management can be extended from this module.</p>
    </section>
  );
}
