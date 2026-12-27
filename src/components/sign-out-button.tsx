"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function signOut() {
    startTransition(async () => {
      setFailed(false);
      // Network failures throw; anything the server rejects comes back as `error`.
      const result = await authClient.signOut().catch(() => null);
      if (!result || result.error) {
        setFailed(true);
        return;
      }
      router.refresh();
    });
  }

  return (
    <>
      <button
        type="button"
        disabled={pending}
        onClick={signOut}
        className="btn btn-primary w-full"
      >
        {pending ? "Signing out…" : "Sign out"}
      </button>
      {failed && (
        <p role="alert" className="mt-3 text-sale">
          We couldn’t sign you out. Please try again.
        </p>
      )}
    </>
  );
}
