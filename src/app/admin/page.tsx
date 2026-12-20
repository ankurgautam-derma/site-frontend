import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminPortalClient } from "@/components/admin/AdminPortalClient";

export const metadata: Metadata = {
  title: "Admin CRM | DermaTrust Clinic",
  robots: { index: false, follow: false },
};

async function checkAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();
  if (!cookieHeader) return false;

  const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:4000";
  try {
    const res = await fetch(`${backendUrl}/api/admin/session`, {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.authenticated);
  } catch {
    return false;
  }
}

export default async function AdminPage() {
  const authenticated = await checkAdminSession();
  return <AdminPortalClient initialAuthenticated={authenticated} />;
}
