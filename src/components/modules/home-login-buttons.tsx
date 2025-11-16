"use client";

import Link from "next/link";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";

export default function HomeLoginButtons() {
  const { data: session } = authClient.useSession();

  if (!!session) return null;

  return (
    <div className="space-x-2 mt-8">
      <Link href="/login">
        <Button>Log In</Button>
      </Link>
      <Link href="/register">
        <Button>Sign Up</Button>
      </Link>
    </div>
  );
}
