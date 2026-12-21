import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@alif/database/server";
import { PortalSection } from "@/components/portal/PortalSection";

export const metadata = { title: "My Donations | ALIF" };
export const dynamic = "force-dynamic";

export default async function PortalDonationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/portal/donations");

  const { data, error } = await supabase
    .from("alif_transactions")
    .select("id, amount, status, created_at, reference")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const rows = error ? [] : (data ?? []);
  const total = rows
    .filter((row) => row.status === "completed")
    .reduce((sum, row) => sum + Number(row.amount || 0), 0);

  return (
    <PortalSection title="Donations" description="Gifts recorded against your signed-in account.">
      <div className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-6">
        <p className="text-sm text-gray-500">Total completed</p>
        <p className="text-3xl font-bold font-heading text-gray-900 dark:text-white">
          ₦{total.toLocaleString()}
        </p>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-gray-500">
          No donations are linked to this account yet. Gifts made before accounts were attached may not appear here.
        </p>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) => (
            <li key={row.id} className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-4 flex justify-between gap-4">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">₦{Number(row.amount || 0).toLocaleString()}</p>
                <p className="text-xs text-gray-500">{row.reference || "No reference"}</p>
              </div>
              <p className="text-sm capitalize text-gray-500">{row.status}</p>
            </li>
          ))}
        </ul>
      )}
      <Link href="/donate" className="inline-block text-sm font-semibold text-brand-red dark:text-brand-red-light hover:underline">
        Make a donation
      </Link>
    </PortalSection>
  );
}
