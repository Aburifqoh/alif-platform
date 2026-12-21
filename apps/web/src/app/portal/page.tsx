import { createClient } from "@alif/database/server";
import { redirect } from "next/navigation";
import {
  BookOpen, Calendar, Heart, Bell,
  Award, ChevronRight, Building2, Store
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "My Dashboard",
  description: "Your ALIF member dashboard",
};

export default async function PortalDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirect=/portal");

  // Fetch profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const displayName = profile?.full_name || user.email?.split("@")[0] || "Member";
  const membershipId = profile?.membership_id || "ALIF-PENDING";

  const { count: upcomingEvents } = await supabase
    .from("events")
    .select("*", { count: "exact", head: true })
    .eq("is_published", true)
    .gte("start_datetime", new Date().toISOString());

  const { data: myDonations, error: donationError } = await supabase
    .from("alif_transactions")
    .select("amount, status")
    .eq("user_id", user.id);
  const donated = donationError
    ? 0
    : (myDonations ?? [])
        .filter((row) => row.status === "completed")
        .reduce((sum, row) => sum + Number(row.amount || 0), 0);

  const quickLinks = [
    { icon: BookOpen, label: "My Courses", href: "/portal/courses" },
    { icon: Calendar, label: "My Events", href: "/portal/events" },
    { icon: Building2, label: "Hostel", href: "/portal/hostel" },
    { icon: Store, label: "Marketplace", href: "/portal/marketplace" },
    { icon: Heart, label: "Donations", href: "/portal/donations" },
    { icon: Award, label: "Certificates", href: "/portal/certificates" },
    { icon: Bell, label: "Notifications", href: "/portal/notifications" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <section className="rounded-[28px] bg-white border border-[#D5E8F4] p-6 sm:p-8 shadow-sm">
        <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">Member portal</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-heading font-bold text-[#C4471C]">
          Welcome back, {displayName}
        </h1>
        <p className="mt-2 text-sm text-[#333333]">
          Membership ID <span className="font-semibold text-[#252525]">{membershipId}</span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/portal/membership" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C4471C] text-white text-sm font-semibold hover:bg-[#8E2E10]">
            <Award className="w-4 h-4" /> Membership card
          </Link>
          <Link href="/portal/profile" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C4471C] text-[#C4471C] text-sm font-semibold bg-white">
            Edit profile
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-heading font-bold text-[#C4471C] mb-4">Quick access</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {quickLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-[#D5E8F4] hover:border-[#C4471C] hover:-translate-y-0.5 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-[#F3F8FC] text-[#C4471C] flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-[#252525] text-center">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Courses enrolled", value: "0", icon: BookOpen },
          { label: "Upcoming events", value: String(upcomingEvents ?? 0), icon: Calendar },
          { label: "Recorded donations", value: `₦${donated.toLocaleString()}`, icon: Heart },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-white rounded-2xl border border-[#D5E8F4] flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F3F8FC] text-[#C4471C] flex items-center justify-center">
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-2xl font-heading font-bold text-[#C4471C]">{stat.value}</div>
              <div className="text-xs text-[#333333]">{stat.label}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-2xl border border-[#D5E8F4] p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-heading font-bold text-[#C4471C]">Upcoming events</h2>
          <Link href="/events" className="text-sm text-[#C4471C] font-semibold inline-flex items-center gap-1">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="text-center py-8 text-[#333333]">
          <Calendar className="w-10 h-10 mx-auto mb-3 text-[#C4471C]/40" />
          <p className="text-sm">No event registrations are listed on this account yet.</p>
          <Link href="/events" className="mt-3 inline-block text-sm font-semibold text-[#C4471C]">
            Browse published events
          </Link>
        </div>
      </section>
    </div>
  );
}
