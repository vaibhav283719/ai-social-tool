"use client";

import { Card, CardContent, CardHeader } from "@/components/card";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { useState } from "react";
import { toast } from "sonner";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    bio: "Passionate about social media marketing and AI tools",
    profilePicture: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Profile updated successfully");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwords.new !== passwords.confirm) {
      toast.error("Passwords do not match");
      return;
    }

    setChangingPassword(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Password changed successfully");
      setPasswords({ current: "", new: "", confirm: "" });
    } finally {
      setChangingPassword(false);
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure? This action cannot be undone.")) {
      toast.success("Account deletion initiated");
    }
  };

  return (
    <section className="space-y-8">
      <h1 className="text-2xl font-semibold">User Profile</h1>

      {/* Profile Information */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Profile Information</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Profile Picture */}
            <div>
              <p className="mb-3 font-medium">Profile Picture</p>
              <div className="flex items-center gap-4">
                <img
                  src={profile.profilePicture}
                  alt="Profile"
                  className="h-24 w-24 rounded-full border-2 border-gray-300"
                />
                <div className="space-y-2">
                  <Button variant="outline">Upload New Picture</Button>
                  <Button variant="ghost">Remove Picture</Button>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Full Name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
              <Input
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                placeholder="Tell us about yourself..."
                rows={4}
                className="w-full rounded-lg border-2 border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-900"
              />
            </div>

            <Button variant="primary" loading={saving} onClick={handleSaveProfile}>
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Email Verification */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Email Verification</h2>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            Your email is verified ✓
          </p>
          <Button variant="outline">Change Email Address</Button>
        </CardContent>
      </Card>

      {/* Change Password */}
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-lg">Change Password</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
            />
            <Input
              label="New Password"
              type="password"
              value={passwords.new}
              onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
            />
            <Button
              variant="primary"
              loading={changingPassword}
              onClick={handleChangePassword}
            >
              Change Password
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Account Deletion */}
      <Card className="border-2 border-red-300 bg-red-50 dark:border-red-900 dark:bg-red-950">
        <CardHeader>
          <h2 className="font-semibold text-lg text-red-800 dark:text-red-200">
            Danger Zone
          </h2>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-red-700 dark:text-red-300">
            Deleting your account is permanent and cannot be undone. All your data will be
            lost.
          </p>
          <Button variant="destructive" onClick={handleDeleteAccount}>
            Delete Account
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
