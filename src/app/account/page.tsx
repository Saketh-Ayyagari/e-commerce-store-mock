import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { PageTransition } from "@/components/page-transition";
import { SignOutButton } from "@/components/sign-out-button";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <PageTransition>
      <div className="page-container min-h-96 py-12">
        <div className="mx-auto max-w-md">
          <Suspense fallback={<p role="status">Loading your account…</p>}>
            <Account />
          </Suspense>
        </div>
      </div>
    </PageTransition>
  );
}

/** The customer's details, or the sign-in form for guests. */
async function Account() {
  const user = await getCurrentUser();
  if (!user) return <AuthForm />;

  const details = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    {
      label: "Member since",
      value: user.createdAt.toLocaleDateString("en-US", {
        dateStyle: "long",
        timeZone: "UTC",
      }),
    },
  ];

  return (
    <>
      <h1 className="mb-6 font-serif text-title">Your account</h1>
      <dl className="mb-8 border-t border-rule">
        {details.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-6 border-b border-rule py-4">
            <dt className="shrink-0 text-muted">{label}</dt>
            <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <SignOutButton />
    </>
  );
}
