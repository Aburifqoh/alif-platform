import Link from "next/link";
import Image from "next/image";
import {
  BookOpen, GraduationCap, Home, HeartHandshake, Users, Handshake,
  ArrowRight, Play, Mic, Moon, Building2, MapPin, CalendarDays,
  Heart, Sparkles, FileText, Phone, Mail, Landmark, BookMarked,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@alif/database/server";
import { ORG } from "@/lib/org";
import { FLYER } from "@/lib/flyer";
import { MosqueIllustration } from "@/components/home/MosqueIllustration";

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    icon: BookOpen,
    label: "Knowledge & Da'wah",
    blurb: "Public outreach rooted in Qur'an and Sunnah.",
    href: "/programmes",
  },
  {
    icon: GraduationCap,
    label: "Education & Madrasah",
    blurb: "Arabic studies and Qur'an memorisation.",
    href: "/programmes",
  },
  {
    icon: Home,
    label: "Hostel & Student Life",
    blurb: "Sky Villa and Al-Abraar accommodation.",
    href: "/hostel",
  },
  {
    icon: HeartHandshake,
    label: "Welfare & Humanitarian",
    blurb: "Care for those who need support.",
    href: "/programmes",
  },
  {
    icon: Users,
    label: "Community Development",
    blurb: "Building people and neighbourhoods.",
    href: "/about",
  },
  {
    icon: Handshake,
    label: "Partnerships",
    blurb: "Work with ALIF as a supporter or ally.",
    href: "/get-involved",
  },
];

const PROGRAMME_TILES = FLYER.activities.map((item, index) => ({
  title: item.title,
  href: item.href,
  icon: [Mic, BookOpen, Moon, HeartHandshake, Building2][index] ?? BookOpen,
  tone: [
    "from-[#8E2E10] via-[#C4471C] to-[#E36A32]",
    "from-[#2F6F96] via-[#4C9BC4] to-[#7EC4E4]",
    "from-[#9C740D] via-[#D4A017] to-[#EFCA5D]",
    "from-[#5C1E0C] via-[#C4471C] to-[#24465B]",
    "from-[#24465B] via-[#2F6F96] to-[#C4471C]",
  ][index] ?? "from-[#C4471C] to-[#5C1E0C]",
}));

const QUICK_LINKS = [
  {
    title: "Apply for hostel",
    desc: "Sky Villa & Al-Abraar — procedures, fees, handbook, and online application.",
    href: "/portal/hostel/apply",
    icon: Home,
    cta: "Start application",
  },
  {
    title: "Support ALIF",
    desc: `Transfer to ${ORG.bank.name} · ${ORG.bank.accountNumber} (${ORG.bank.accountName}).`,
    href: "/donate",
    icon: Heart,
    cta: "Donate now",
  },
  {
    title: "Get involved",
    desc: "Volunteer, partner, or send a membership enquiry to the ALIF office.",
    href: "/get-involved",
    icon: Handshake,
    cta: "Send enquiry",
  },
];

const GALLERY = [
  { src: "/flyer.png", alt: "ALIF official flyer", label: "Mission flyer", href: "/about" },
  { src: "/core-activities.jpg", alt: "ALIF core activities", label: "Core activities", href: "/programmes" },
  { src: "/alif-mockup.png", alt: "ALIF visual", label: "Foundation identity", href: "/gallery" },
  { src: "/logo.jpg", alt: "ALIF logo", label: "Brand mark", href: "/about" },
];

export default async function HomePage() {
  const supabase = await createClient();
  const now = new Date().toISOString();

  const [{ data: liveEvents }, { data: programmes }, { data: articles }, { data: notices }] = await Promise.all([
    supabase
      .from("events")
      .select("id, title, start_datetime, location, event_type")
      .eq("is_published", true)
      .gte("start_datetime", now)
      .order("start_datetime", { ascending: true })
      .limit(3),
    supabase
      .from("alif_programmes")
      .select("id, title, slug, description")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .limit(6),
    supabase
      .from("articles")
      .select("id, title, slug, created_at")
      .eq("is_approved", true)
      .order("created_at", { ascending: false })
      .limit(1),
    supabase
      .from("hostel_notices")
      .select("title, slug, created_at")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(1),
  ]);

  const upcomingLive = liveEvents ?? [];
  const featuredNews = articles?.[0] ?? null;
  const featuredNotice = notices?.[0] ?? null;

  const eventItems = upcomingLive.length
    ? upcomingLive.map((event) => ({
        key: event.id as string,
        month: event.start_datetime
          ? new Date(event.start_datetime).toLocaleString("en-NG", { month: "short", timeZone: ORG.timezone }).toUpperCase()
          : "",
        day: event.start_datetime ? new Date(event.start_datetime).getDate().toString() : "",
        title: event.title as string,
        detail: (event.location as string) || "ALIF programme",
      }))
    : [];

  return (
    <div className="bg-transparent text-[#1C1C1C]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#D5E8F4]">
        <div className="absolute inset-0 islamic-pattern opacity-70" />
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#C4471C]/[0.07] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-16 w-[380px] h-[380px] rounded-full bg-[#4C9BC4]/[0.12] blur-3xl pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-14 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="animate-[fadeUp_0.6s_var(--ease-spring)_both]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5E8F4] bg-white/80 backdrop-blur px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C4471C] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              Welcome to ALIF · Ilorin
            </div>

            <h1 className="mt-5 text-[34px] sm:text-[48px] lg:text-[56px] leading-[1.08] font-heading font-bold text-[#1C1C1C]">
              Al-Ibaanah{" "}
              <span className="text-[#C4471C]">Islamic Foundation</span>
            </h1>

            <p className="mt-4 text-[18px] sm:text-[22px] italic font-heading text-[#C4471C]">
              {ORG.motto}
            </p>

            <p className="mt-4 max-w-xl text-[15px] sm:text-[16px] leading-relaxed text-[#333333]">
              Da&apos;wah, Islamic education, humanitarian service and community development
              from {ORG.address.city}, {ORG.address.state} — grounded upon the Qur&apos;an, Sunnah,
              and the understanding of the Salaf.
            </p>

            <p className="mt-3 text-sm text-[#555]">
              Patron: <span className="font-semibold text-[#1C1C1C]">{ORG.patron}</span>
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Link href="/about" className="btn-primary">
                Discover ALIF <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/hostel" className="btn-secondary">
                Hostel information
              </Link>
              <Link href="/gallery" className="btn-ghost">
                <Play className="w-4 h-4 fill-[#2F6F96]" /> Gallery
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Da'wah", "Education", "Hostel", "Welfare", "Community"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white/90 border border-[#D5E8F4] px-3 py-1.5 text-[12px] font-semibold text-[#2F6F96]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="relative animate-[fadeUp_0.7s_var(--ease-spring)_0.08s_both]">
            <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-[#C4471C]/20 via-[#4C9BC4]/15 to-transparent blur-xl pointer-events-none" />
            <div className="relative rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(47,111,150,0.22)] border border-white/80 bg-white">
              <MosqueIllustration className="w-full h-[260px] sm:h-[360px] lg:h-[380px]" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#1C1C1C]/80 via-[#1C1C1C]/30 to-transparent">
                <p className="text-white text-sm font-semibold">Serving the Ummah from Ilorin</p>
                <p className="text-white/85 text-xs mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {ORG.address.line1}, {ORG.address.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 -mt-6 sm:-mt-8 relative z-10 pb-10 sm:pb-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {PILLARS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group rounded-2xl bg-white border border-[#D5E8F4] p-3.5 sm:p-4 text-center shadow-sm hover:shadow-md hover:border-[#C4471C]/35 active:scale-[0.99] transition-all touch-manipulation min-h-[7.5rem] sm:min-h-0 flex flex-col items-center justify-center"
            >
              <div className="mx-auto w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FFF6F1] flex items-center justify-center group-hover:bg-[#C4471C] transition-colors">
                <item.icon className="w-5 h-5 text-[#C4471C] group-hover:text-white transition-colors" strokeWidth={1.75} />
              </div>
              <p className="mt-2.5 text-[11px] sm:text-[12px] font-semibold text-[#C4471C] leading-snug">{item.label}</p>
              <p className="mt-1 text-[11px] text-[#555] leading-snug hidden sm:block">{item.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* About + Events */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-12 sm:pb-16 grid lg:grid-cols-[1.2fr_0.8fr] gap-6 sm:gap-8 items-start">
        <div className="rounded-[28px] bg-white border border-[#D5E8F4] shadow-sm overflow-hidden">
          <div className="grid sm:grid-cols-2 gap-0">
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">About ALIF</p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-heading font-bold text-[#1C1C1C]">Who We Are</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#333333]">{FLYER.mission}</p>
              <p className="mt-4 text-sm font-medium text-[#2F6F96] border-l-4 border-[#4C9BC4] pl-3">
                {FLYER.generation}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link href="/about" className="btn-primary text-center">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/about/governance" className="btn-secondary text-center">
                  Governance
                </Link>
              </div>
            </div>
            <Link href="/about" className="relative block min-h-[240px] sm:min-h-[320px] bg-[#F3F8FC] touch-manipulation">
              <Image
                src="/flyer.png"
                alt="ALIF official flyer: mission and core activities"
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 100vw, 40vw"
                priority
              />
            </Link>
          </div>
        </div>

        <aside className="rounded-[28px] bg-white border border-[#D5E8F4] p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="text-[18px] font-heading font-bold text-[#1C1C1C] flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-[#C4471C] shrink-0" />
              Upcoming
            </h2>
            <Link
              href={upcomingLive.length ? "/events" : "/calendar"}
              className="text-xs font-semibold text-[#C4471C] min-h-10 inline-flex items-center px-2 touch-manipulation"
            >
              View all →
            </Link>
          </div>
          {eventItems.length > 0 ? (
            <ul className="space-y-3">
              {eventItems.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3 rounded-2xl border border-[#EAF2F8] bg-[#F8FBFD] p-3"
                >
                  <div className="w-14 shrink-0 rounded-xl bg-white border border-[#D5E8F4] text-center py-2">
                    <div className="text-[10px] font-bold tracking-wider text-[#C4471C]">{item.month || "—"}</div>
                    <div className="text-[15px] font-heading font-bold text-[#1C1C1C] leading-tight">{item.day}</div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#252525] leading-snug">{item.title}</p>
                    <p className="text-xs text-[#555] mt-1">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#555] leading-relaxed">
              Programme dates are announced on the events page.{" "}
              <Link href="/calendar" className="font-semibold text-[#C4471C] hover:underline">
                View the calendar
              </Link>
              .
            </p>
          )}
        </aside>
      </section>

      {/* Media strip */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-12 sm:pb-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
          <div>
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">From our media</p>
            <h2 className="mt-1 text-[26px] sm:text-[32px] font-heading font-bold text-[#1C1C1C]">Visual identity</h2>
          </div>
          <Link href="/gallery" className="btn-ghost sm:w-auto justify-start sm:justify-center px-0 sm:px-5">
            Open gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {GALLERY.map((item) => (
            <Link
              key={item.src}
              href={item.href}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#D5E8F4] bg-white shadow-sm hover:shadow-md active:scale-[0.99] transition-all touch-manipulation"
            >
              <Image src={item.src} alt={item.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 1024px) 50vw, 25vw" />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/65 to-transparent">
                <p className="text-white text-xs font-semibold">{item.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Programmes */}
      <section className="bg-white border-y border-[#D5E8F4] py-12 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">What we do</p>
              <h2 className="mt-2 text-[28px] sm:text-[36px] font-heading font-bold text-[#1C1C1C]">
                Programmes &amp; activities
              </h2>
              <p className="mt-2 text-sm text-[#555] max-w-xl">
                Da&apos;wah, Islamic education, hostel support, and welfare services of the foundation.
              </p>
            </div>
            <Link href="/programmes" className="btn-secondary">
              All programmes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {(programmes && programmes.length >= 5
              ? programmes.slice(0, 5).map((p, index) => ({
                  title: p.title as string,
                  href: "/programmes",
                  icon: [Mic, BookOpen, Moon, HeartHandshake, Building2][index] ?? BookOpen,
                  tone: PROGRAMME_TILES[index]?.tone ?? "from-[#C4471C] to-[#8E2E10]",
                }))
              : PROGRAMME_TILES
            ).map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="group relative rounded-2xl overflow-hidden h-[160px] sm:h-[200px] shadow-sm ring-1 ring-black/5 hover:shadow-lg active:scale-[0.99] transition-all touch-manipulation"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${tile.tone}`} />
                <div className="absolute inset-0 islamic-pattern opacity-40 pointer-events-none" />
                <tile.icon className="absolute top-5 right-5 w-10 h-10 text-white/25 group-hover:text-white/40 transition-colors" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-[13px] sm:text-[14px] font-semibold leading-snug">{tile.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hostel spotlight */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="rounded-[28px] overflow-hidden border border-[#D5E8F4] bg-gradient-to-br from-[#F3F8FC] via-white to-[#FFF6F1] shadow-sm">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">Student accommodation</p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-heading font-bold text-[#1C1C1C]">
                Sky Villa &amp; Al-Abraar Hostels
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#333333]">
                Official hostel information, resident handbook, notices, and online application
                are published on this site. Fees are paid only into the foundation Jaiz Bank account after approval.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#333]">
                <li className="flex gap-2 items-start">
                  <ShieldCheck className="w-4 h-4 text-[#C4471C] mt-0.5 shrink-0" />
                  Procedures and requirements on the hostel page
                </li>
                <li className="flex gap-2 items-start">
                  <BookMarked className="w-4 h-4 text-[#2F6F96] mt-0.5 shrink-0" />
                  Resident handbook on the hostel rules page
                </li>
                <li className="flex gap-2 items-start">
                  <Phone className="w-4 h-4 text-[#9C740D] mt-0.5 shrink-0" />
                  Hostel lines: {ORG.hostelPhones.join(" · ")}
                </li>
              </ul>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link href="/portal/hostel/apply" className="btn-primary">
                  Apply online <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/hostel/rules" className="btn-secondary">
                  Read handbook
                </Link>
              </div>
            </div>
            <div className="relative min-h-[220px] lg:min-h-full bg-[#24465B]">
              <Image
                src="/core-activities.jpg"
                alt="ALIF programmes and student life"
                fill
                className="object-cover opacity-90"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/55 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-semibold text-sm">Hostel · Education · Community</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-12 sm:pb-14">
        <div className="text-center mb-8">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">Take part</p>
          <h2 className="mt-2 text-[28px] sm:text-[32px] font-heading font-bold text-[#1C1C1C]">Clear next steps</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-[24px] border border-[#D5E8F4] bg-white p-5 sm:p-6 shadow-sm hover:border-[#C4471C]/40 hover:shadow-md active:scale-[0.99] transition-all touch-manipulation flex flex-col"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFF6F1] text-[#C4471C] flex items-center justify-center group-hover:bg-[#C4471C] group-hover:text-white transition-colors">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-lg font-heading font-bold text-[#1C1C1C]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#555] leading-relaxed flex-1">{item.desc}</p>
              <span className="mt-5 inline-flex items-center justify-center gap-1.5 min-h-11 rounded-full bg-[#FFF6F1] text-sm font-semibold text-[#C4471C] group-hover:bg-[#C4471C] group-hover:text-white transition-colors px-4">
                {item.cta} <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Support / Presence / News */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-12 sm:pb-16 grid lg:grid-cols-3 gap-4 sm:gap-5">
        <div className="rounded-[28px] bg-gradient-to-br from-[#8E2E10] via-[#C4471C] to-[#E36A32] text-white p-6 sm:p-8 flex flex-col justify-between min-h-[260px] shadow-[0_20px_40px_rgba(196,71,28,0.25)] relative overflow-hidden">
          <div className="absolute inset-0 islamic-pattern opacity-30 pointer-events-none" />
          <div className="relative">
            <p className="text-[12px] tracking-[0.16em] uppercase text-white/70 font-semibold">Support</p>
            <h2 className="mt-2 text-[26px] sm:text-[28px] font-heading font-bold">Support our work</h2>
            <p className="mt-3 text-sm text-white/90 leading-relaxed">{FLYER.join}</p>
            <div className="mt-4 rounded-2xl bg-white/10 border border-white/20 p-3 text-xs space-y-1">
              <p className="flex items-center gap-2 font-semibold"><Landmark className="w-3.5 h-3.5" /> {ORG.bank.name}</p>
              <p>{ORG.bank.accountName}</p>
              <p className="tracking-wide">{ORG.bank.accountNumber}</p>
            </div>
          </div>
          <Link
            href="/donate"
            className="relative mt-6 inline-flex w-full sm:w-fit items-center justify-center gap-2 min-h-11 bg-white text-[#C4471C] px-5 rounded-full text-sm font-semibold hover:bg-[#FFF6F1] active:scale-[0.98] touch-manipulation transition-all"
          >
            Donate now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-[28px] bg-white border border-[#D5E8F4] p-6 sm:p-8 shadow-sm">
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#C4471C] font-semibold">Presence</p>
          <h2 className="mt-2 text-[22px] font-heading font-bold text-[#1C1C1C]">Where ALIF serves</h2>
          <p className="text-xs text-[#555] mt-1">Hostel, education, and the Ilorin office.</p>
          <ul className="mt-6 space-y-4">
            <li className="flex gap-3 items-start">
              <span className="w-10 h-10 rounded-xl bg-[#FFF6F1] flex items-center justify-center shrink-0">
                <Home className="w-5 h-5 text-[#C4471C]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#1C1C1C]">Sky Villa &amp; Al-Abraar</p>
                <p className="text-xs text-[#555]">Student hostel · handbook · notices</p>
              </div>
            </li>
            <li className="flex gap-3 items-start">
              <span className="w-10 h-10 rounded-xl bg-[#F3F8FC] flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-[#2F6F96]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#1C1C1C]">Da&apos;wah &amp; education</p>
                <p className="text-xs text-[#555]">Lectures, madrasah, and public outreach</p>
              </div>
            </li>
            <li className="flex gap-3 items-start">
              <span className="w-10 h-10 rounded-xl bg-[#FEFCF5] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#9C740D]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#1C1C1C]">{ORG.address.city}, {ORG.address.state}</p>
                <p className="text-xs text-[#555]">{ORG.address.line1}, {ORG.address.line2}</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="rounded-[28px] bg-white border border-[#D5E8F4] overflow-hidden shadow-sm flex flex-col">
          <div className="flex items-center justify-between gap-3 px-5 sm:px-6 pt-6">
            <h2 className="text-[22px] font-heading font-bold text-[#1C1C1C] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#C4471C] shrink-0" />
              Latest
            </h2>
            <Link
              href={featuredNews ? "/articles" : "/hostel/notices"}
              className="text-xs font-semibold text-[#C4471C] min-h-10 inline-flex items-center px-2 touch-manipulation"
            >
              View all →
            </Link>
          </div>
          {featuredNews ? (
            <Link href={`/articles/${featuredNews.slug}`} className="block p-5 sm:p-6 pt-4 flex-1 touch-manipulation">
              <div className="relative h-28 rounded-2xl overflow-hidden mb-4">
                <Image src="/alif-mockup.png" alt="" fill className="object-cover" sizes="400px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-wider text-white/90">Article</span>
              </div>
              <p className="font-semibold text-sm leading-snug">{featuredNews.title}</p>
            </Link>
          ) : featuredNotice ? (
            <Link href={`/hostel/notices/${featuredNotice.slug}`} className="block p-5 sm:p-6 pt-4 flex-1 touch-manipulation">
              <div className="relative h-28 rounded-2xl overflow-hidden mb-4">
                <Image src="/core-activities.jpg" alt="" fill className="object-cover" sizes="400px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-wider text-white/90">Hostel notice</span>
              </div>
              <p className="font-semibold text-sm leading-snug">{featuredNotice.title}</p>
            </Link>
          ) : (
            <Link href="/hostel" className="block p-5 sm:p-6 pt-4 flex-1 touch-manipulation">
              <div className="relative h-28 rounded-2xl overflow-hidden mb-4">
                <Image src="/flyer.png" alt="" fill className="object-cover object-top" sizes="400px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-wider text-white/90">Hostel</span>
              </div>
              <p className="font-semibold text-sm">Sky Villa &amp; Al-Abraar hostel information</p>
              <p className="text-xs text-[#555] mt-1">Application, fees, and notices are on the hostel page.</p>
            </Link>
          )}
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-[#D5E8F4] bg-[#F3F8FC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="text-xl font-heading font-bold text-[#1C1C1C]">Visit or write to ALIF</h2>
            <p className="mt-1 text-sm text-[#555]">
              {ORG.address.line1}, {ORG.address.line2}, {ORG.address.city}, {ORG.address.state}
            </p>
            <p className="mt-1 text-sm text-[#555]">Patron: {ORG.patron}</p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto">
            <a href={`tel:${ORG.phones[0].replace(/\s/g, "")}`} className="btn-secondary">
              <Phone className="w-4 h-4" />
              {ORG.phones[0]}
            </a>
            <a href={`mailto:${ORG.email}`} className="btn-ghost bg-white border border-[#D5E8F4]">
              <Mail className="w-4 h-4" />
              Email ALIF
            </a>
            <Link href="/contact" className="btn-primary">
              Contact page <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
