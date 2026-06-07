"use client";

import { AuthCard } from "@/components/auth-card";
import { Input } from "@/components/input";
import { Button } from "@/components/button";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        toast.error(result.error || "Login failed");
      } else if (result?.ok) {
        toast.success("Login successful!");
        router.push("/dashboard");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Sign In" description="Welcome back to AI Social Tool">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />

        <Button type="submit" fullWidth loading={loading} variant="primary">
          Sign In
        </Button>

        <div className="space-y-2 text-center text-sm">
          <Link href="/auth/forgot-password" className="block text-blue-600 hover:underline">
            Forgot your password?
          </Link>
          <p>
            Don't have an account?{" "}
            <Link href="/auth/signup" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </form>

      <div className="my-6 border-t border-gray-300 dark:border-gray-700"></div>

      <div className="space-y-2">
        <Button variant="outline" fullWidth className="gap-2">
          Sign in with Google
        </Button>
        <Button variant="outline" fullWidth className="gap-2">
          Sign in with GitHub
        </Button>
      </div>
    </AuthCard>
  );
}
