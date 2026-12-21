import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ORG, orgAddressText } from "@/lib/org";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#C4471C] text-white border-t-4 border-[#4C9BC4]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <BrandLogo inverted blend="soft" showWordmark={false} markClassName="w-14 h-14" />
          <p className="mt-3 text-sm font-bold uppercase tracking-wide">Al-Ibaanah Islamic Foundation (ALIF)</p>
          <p className="mt-2 text-sm italic text-white/85">{ORG.motto}</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/90">
            <li><Link href="/about" className="hover:underline">About ALIF</Link></li>
            <li><Link href="/programmes" className="hover:underline">Programmes</Link></li>
            <li><Link href="/events" className="hover:underline">Events</Link></li>
            <li><Link href="/hostel" className="hover:underline">Hostel</Link></li>
            <li><Link href="/gallery" className="hover:underline">Gallery</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Our Resources</h4>
          <ul className="space-y-2 text-sm text-white/90">
            <li><Link href="/articles" className="hover:underline">News & Publications</Link></li>
            <li><Link href="/reports" className="hover:underline">Annual reports</Link></li>
            <li><Link href="/policies" className="hover:underline">Policy library</Link></li>
            <li><Link href="/privacy" className="hover:underline">Privacy</Link></li>
            <li><Link href="/terms" className="hover:underline">Terms</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Get In Touch</h4>
          <div className="space-y-2.5 text-sm text-white/90">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{orgAddressText()}</span>
            </div>
            <a href={`mailto:${ORG.email}`} className="flex items-center gap-2 hover:underline">
              <Mail className="w-4 h-4" /> {ORG.email}
            </a>
            {ORG.phones.map((phone) => (
              <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:underline">
                <Phone className="w-4 h-4" /> {phone}
              </a>
            ))}
          </div>
          <div className="mt-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-white/80">Social — placeholder</p>
            <div className="mt-2 flex gap-2">
              {["Facebook", "Instagram", "YouTube", "X"].map((name) => (
                <span
                  key={name}
                  title={`${name} — placeholder. No profile URL is confirmed.`}
                  className="inline-flex h-8 items-center rounded-full border border-white/40 px-2.5 text-[11px] text-white/80"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.14em] text-white/80">Newsletter — placeholder</p>
            <input
              disabled
              placeholder="Email not collected yet"
              className="w-full rounded-full border border-white/30 bg-white/10 px-3 py-2 text-sm placeholder:text-white/60"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/80">
          <span>© {year} {ORG.legalName} (ALIF). All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/sitemap.xml">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
