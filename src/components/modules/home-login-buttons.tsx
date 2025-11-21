"use client";

import Link from "next/link";

import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";

export default function HomeLoginButtons() {
  const { data: session } = authClient.useSession();

  return (
    <div className="space-x-2 mt-8">
      {session ? (
        <Link href="/dashboard">
          <Button>View Dashboard</Button>
        </Link>
      ) : (
        <>
          <Link href="/login">
            <Button>Log In</Button>
          </Link>
          <Link href="/register">
            <Button>Sign Up</Button>
          </Link>
        </>
      )}
    </div>
  );
}
