import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@alif/database/server";
import { PortalSection } from "@/components/portal/PortalSection";

export const metadata = { title: "My Courses | ALIF" };
export const dynamic = "force-dynamic";

export default async function PortalCoursesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/portal/courses");

  const { data: programmes } = await supabase
    .from("alif_programmes")
    .select("id, title, description")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  const list = programmes ?? [];

  return (
    <PortalSection
      title="My Courses"
      description="ALIF does not enrol members into separate courses yet. These are the active programmes."
    >
      {list.length === 0 ? (
        <p className="text-sm text-gray-500">No active programmes.</p>
      ) : (
        <ul className="space-y-3">
          {list.map((item) => (
            <li key={item.id} className="bg-white dark:bg-[#161b22] rounded-2xl border border-[#D5E8F4] p-4">
              <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
              <p className="text-sm text-gray-500 mt-1">{item.description || ""}</p>
            </li>
          ))}
        </ul>
      )}
      <Link href="/programmes" className="inline-block text-sm text-brand-red dark:text-brand-red-light hover:underline">
        View programmes
      </Link>
    </PortalSection>
  );
}
