import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F3F8FC] text-[#252525]">
      <div className="bg-[#C4471C] text-white">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <BrandLogo inverted blend="soft" markClassName="w-9 h-9" />
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/portal" className="hover:underline">Member</Link>
            <Link href="/portal/hostel" className="hover:underline">Hostel</Link>
            <Link href="/portal/marketplace" className="hover:underline">Marketplace</Link>
            <Link href="/" className="hover:underline hidden sm:inline">Website</Link>
          </nav>
        </div>
      </div>
      {children}
    </div>
  );
}
