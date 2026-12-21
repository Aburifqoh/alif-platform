"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ORG } from "@/lib/org";
import {
  Menu, X, ChevronDown, User, LogOut, LayoutDashboard,
  Mail, Phone, Heart, Home, Search,
} from "lucide-react";

const NAV_LINKS = [
  {
    label: "About ALIF",
    href: "/about",
    children: [
      { label: "Who we are", href: "/about" },
      { label: "Governance", href: "/about/governance" },
    ],
  },
  {
    label: "Programmes",
    href: "/programmes",
    children: [
      { label: "All programmes", href: "/programmes" },
      { label: "Calendar", href: "/calendar" },
    ],
  },
  { label: "Events", href: "/events" },
  {
    label: "Hostel",
    href: "/hostel",
    children: [
      { label: "Sky Villa & Al-Abraar", href: "/hostel" },
      { label: "Notices", href: "/hostel/notices" },
      { label: "Resident Handbook", href: "/hostel/rules" },
      { label: "Apply online", href: "/portal/hostel/apply" },
    ],
  },
  {
    label: "Media",
    href: "/gallery",
    children: [
      { label: "Gallery", href: "/gallery" },
      { label: "Articles", href: "/articles" },
    ],
  },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const primaryPhone = ORG.phones[0];
  const isPortal = pathname?.startsWith("/portal") || pathname?.startsWith("/admin");

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, []);

  if (isPortal) return null;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/articles?q=${encodeURIComponent(q)}` : "/articles");
  };

  const toggleDropdown = (href: string) => {
    setActiveDropdown((current) => (current === href ? null : href));
  };

  return (
    <header className="sticky top-0 z-[100] w-full">
      <div className="bg-gradient-to-r from-white via-[#F3F8FC] to-[#D7EEF8] border-b border-[#D5E8F4]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 min-h-[72px] py-2 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-3 min-w-0 flex-1">
            <BrandLogo
              linked={false}
              showWordmark={false}
              blend="multiply"
              markClassName="w-12 h-12 sm:w-[3.75rem] sm:h-[3.75rem] rounded-none"
            />
            <div className="min-w-0">
              <div className="text-[12px] sm:text-[15px] font-bold tracking-wide text-[#C4471C] font-heading leading-tight uppercase truncate">
                Al-Ibaanah Islamic Foundation (ALIF)
              </div>
              <div className="hidden sm:block text-[12px] italic text-[#C4471C]/80 font-heading truncate">
                {ORG.motto}
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-3 xl:gap-5 text-[13px] text-[#C4471C] shrink-0">
            <a
              href={`mailto:${ORG.email}`}
              className="inline-flex items-center gap-1.5 min-h-11 px-2 rounded-lg hover:bg-white/70 transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">{ORG.email}</span>
              <span className="xl:hidden">Email</span>
            </a>
            <a
              href={`tel:${primaryPhone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 min-h-11 px-2 rounded-lg hover:bg-white/70 transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="hidden xl:inline">{primaryPhone}</span>
              <span className="xl:hidden">Call</span>
            </a>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-1.5 min-h-11 bg-[#C4471C] text-white font-semibold px-5 rounded-full hover:bg-[#8E2E10] active:scale-[0.98] transition-all touch-manipulation"
            >
              <Heart className="w-3.5 h-3.5" /> Donate
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0 lg:hidden">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-1 min-h-11 px-3.5 rounded-full bg-[#C4471C] text-white text-sm font-semibold active:scale-[0.98] touch-manipulation"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Donate</span>
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl text-[#C4471C] hover:bg-white/80 active:bg-white touch-manipulation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#C4471C] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-12 hidden lg:flex items-center justify-between">
          <nav ref={dropdownRef} className="flex items-center gap-0.5 text-[13px] font-medium">
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-10 min-w-10 px-3 rounded-md hover:bg-white/10 active:bg-white/20 touch-manipulation"
              aria-label="Home"
            >
              <Home className="w-4 h-4" />
            </Link>
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.href)}
                onMouseLeave={() => link.children && setActiveDropdown(null)}
              >
                {link.children ? (
                  <div className="flex items-center">
                    <Link
                      href={link.href}
                      className={cn(
                        "px-3 py-2 rounded-l-md hover:bg-white/10 active:bg-white/20 min-h-10 inline-flex items-center touch-manipulation",
                        pathname?.startsWith(link.href) && "bg-white/15",
                      )}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={activeDropdown === link.href}
                      aria-label={`${link.label} submenu`}
                      onClick={() => toggleDropdown(link.href)}
                      className={cn(
                        "px-2 py-2 rounded-r-md hover:bg-white/10 active:bg-white/20 min-h-10 inline-flex items-center touch-manipulation",
                        pathname?.startsWith(link.href) && "bg-white/15",
                      )}
                    >
                      <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", activeDropdown === link.href && "rotate-180")} />
                    </button>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className={cn(
                      "px-3 py-2 rounded-md hover:bg-white/10 active:bg-white/20 min-h-10 inline-flex items-center touch-manipulation",
                      pathname === link.href && "bg-white/15",
                    )}
                  >
                    {link.label}
                  </Link>
                )}
                {link.children && (
                  <div
                    className={cn(
                      "absolute top-full left-0 pt-1 z-20",
                      activeDropdown === link.href ? "block" : "hidden",
                    )}
                  >
                    <div className="w-56 bg-white text-[#252525] rounded-xl shadow-lg py-1.5 border border-[#D5E8F4]">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-3 text-sm hover:bg-[#F3F8FC] hover:text-[#C4471C] active:bg-[#FFF6F1] touch-manipulation"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            {user ? (
              <Link
                href="/portal"
                className="inline-flex items-center justify-center min-h-10 min-w-10 hover:bg-white/10 rounded-md touch-manipulation"
                aria-label="Portal"
              >
                <LayoutDashboard className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-3 min-h-10 rounded-md hover:bg-white/10 text-sm touch-manipulation"
              >
                <User className="w-4 h-4" /> Sign in
              </Link>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="inline-flex items-center justify-center min-h-10 min-w-10 hover:bg-white/10 rounded-md touch-manipulation"
              aria-label="Search"
              aria-expanded={searchOpen}
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
        {searchOpen ? (
          <form onSubmit={submitSearch} className="hidden lg:block max-w-[1280px] mx-auto px-4 pb-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="w-full rounded-md px-3 py-3 text-sm text-[#252525] bg-white"
            />
          </form>
        ) : null}
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#C4471C] text-white px-4 py-3 space-y-1 border-t border-white/10 max-h-[calc(100dvh-5rem)] overflow-y-auto">
          <Link href="/" className="block py-3 text-sm font-medium touch-manipulation">Home</Link>
          {NAV_LINKS.map((link) => (
            <div key={link.href} className="border-t border-white/10">
              <Link href={link.href} className="block py-3 text-sm font-medium touch-manipulation">
                {link.label}
              </Link>
              {link.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block py-2.5 pl-4 text-sm text-white/85 touch-manipulation"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="border-t border-white/10 pt-2 space-y-1">
            <a href={`tel:${primaryPhone.replace(/\s/g, "")}`} className="flex items-center gap-2 py-3 text-sm touch-manipulation">
              <Phone className="w-4 h-4" /> {primaryPhone}
            </a>
            <a href={`mailto:${ORG.email}`} className="flex items-center gap-2 py-3 text-sm touch-manipulation">
              <Mail className="w-4 h-4" /> {ORG.email}
            </a>
            <Link href="/donate" className="flex items-center gap-2 py-3 font-semibold touch-manipulation">
              <Heart className="w-4 h-4" /> Donate
            </Link>
            {user ? (
              <>
                <Link href="/portal" className="flex items-center gap-2 py-3 text-sm touch-manipulation">
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                <button type="button" onClick={signOut} className="flex items-center gap-2 py-3 text-sm w-full text-left touch-manipulation">
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </>
            ) : (
              <Link href="/login" className="flex items-center gap-2 py-3 text-sm touch-manipulation">
                <User className="w-4 h-4" /> Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
