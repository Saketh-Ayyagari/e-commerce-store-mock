import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = { title: "Account" };

// Placeholder until Better Auth is connected.
export default function AccountPage() {
  return (
    <PageTransition>
      <div className="page-container py-24 text-center">
        <h1 className="mb-3 font-serif text-title">Accounts are coming soon</h1>
        <p className="mb-6">You can browse everything without signing in.</p>
        <Link href="/shop/all" className="btn btn-primary">
          Shop all shoes
        </Link>
      </div>
    </PageTransition>
  );
}
