import Image from "next/image";
import { FLYER } from "@/lib/flyer";

export function FlyerCard({ className = "" }: { className?: string }) {
  return (
    <figure className={`rounded-[24px] overflow-hidden border border-[#D5E8F4] bg-white shadow-sm ${className}`}>
      <Image
        src="/flyer.png"
        alt="ALIF official flyer: mission, core activities, and how to join"
        width={900}
        height={680}
        className="w-full h-auto"
      />
      <figcaption className="px-5 py-4 text-sm leading-relaxed text-[#333333] border-t border-[#D5E8F4]">
        {FLYER.generation}
      </figcaption>
    </figure>
  );
}
