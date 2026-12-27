"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, useTransition } from "react";
import { authClient } from "@/lib/auth-client";

// Better Auth's default limits, repeated so the browser can check them first.
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 128;

const FALLBACK_ERROR = "Something went wrong. Please try again.";

/** Signs a customer in, or creates their account, without leaving the page. */
export function AuthForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  // Visited pages stay mounted but hidden, so clear the typed password on leaving.
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => {
      form?.reset();
      setError(null);
    };
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const name = String(data.get("name") ?? "").trim();

    if (creating && !name) {
      setError("Enter your name.");
      return;
    }

    startTransition(async () => {
      setError(null);
      // Network failures throw; anything the server rejects comes back as `error`.
      const result = await (
        creating
          ? authClient.signUp.email({ name, email, password })
          : authClient.signIn.email({ email, password })
      ).catch(() => null);

      if (!result || result.error) {
        setError(
          result?.error?.status === 429
            ? "Too many attempts. Wait a few seconds, then try again."
            : result?.error?.message || FALLBACK_ERROR,
        );
        return;
      }
      // Renders the page again, now with the customer's details.
      router.refresh();
    });
  }

  return (
    <>
      <h1 className="mb-2 font-serif text-title">
        {creating ? "Create an account" : "Sign in"}
      </h1>
      <p className="mb-6">
        You don’t need an account to browse.{" "}
        <Link href="/shop/all" className="underline">
          Shop all shoes
        </Link>
      </p>

      {/* `post` keeps the password out of the URL if JavaScript hasn't loaded. */}
      <form ref={formRef} method="post" onSubmit={submit} className="grid gap-4">
        {creating && (
          <Field label="Name" name="name" type="text" autoComplete="name" />
        )}
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field
          label={creating ? `Password (at least ${PASSWORD_MIN} characters)` : "Password"}
          name="password"
          type="password"
          autoComplete={creating ? "new-password" : "current-password"}
          minLength={creating ? PASSWORD_MIN : undefined}
          maxLength={PASSWORD_MAX}
        />

        {error && (
          <p role="alert" className="text-sale">
            {error}
          </p>
        )}

        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? "Please wait…" : creating ? "Create account" : "Sign in"}
        </button>
      </form>

      <p className="mt-6">
        {creating ? "Already have an account?" : "New here?"}{" "}
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            setCreating(!creating);
            setError(null);
          }}
          className="font-semibold underline hover:text-brand"
        >
          {creating ? "Sign in" : "Create an account"}
        </button>
      </p>
    </>
  );
}

function Field({ label, ...input }: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="grid gap-1.5 font-medium">
      {label}
      {/* BORDERS - same thin grey outline as the search box. */}
      <input
        required
        className="h-11 w-full rounded-control border border-field px-3 font-normal text-ink"
        {...input}
      />
    </label>
  );
}
