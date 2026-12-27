import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { auth } from "./auth";

/**
 * The signed-in customer, or null for a guest. It never redirects, so pages stay
 * open to everyone unless they check for null themselves.
 *
 * Reads the request's cookies, so call it from inside <Suspense>.
 */
export const getCurrentUser = cache(async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
    // Pages can't set cookies, so extending the session here would only update
    // the database and leave the browser's cookie behind.
    query: { disableRefresh: true },
  });
  if (!session) return null;

  const { id, name, email, createdAt } = session.user;
  return { id, name, email, createdAt };
});
