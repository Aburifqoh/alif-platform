import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUserRoles } from "@/lib/auth";

export const metadata = { title: "Dashboard | ALIF Admin" };

const STAFF = ["admin", "super_admin", "hostel_manager"];

export default async function AdminPage() {
  const ctx = await getCurrentUserRoles();
  if (!ctx) redirect("/login?redirect=/");
  if (!ctx.roleNames.some((role) => STAFF.includes(role))) {
    redirect("/login?error=This%20account%20does%20not%20have%20admin%20access.");
  }

  const { supabase } = ctx;
  const [members, pendingApps, articles] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("hostel_applications").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("articles").select("*", { count: "exact", head: true }),
  ]);

  const cards = [
    { label: "Members", value: members.count ?? 0, href: "/users" },
    { label: "Pending hostel applications", value: pendingApps.count ?? 0, href: "/hostel/applications" },
    { label: "Articles", value: articles.count ?? 0, href: "/articles" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="rounded-xl border bg-white p-6 shadow-sm hover:border-slate-400">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{card.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
