import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  markClassName,
  showWordmark = true,
  inverted = false,
  linked = true,
  blend = "auto",
}: {
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
  inverted?: boolean;
  linked?: boolean;
  /** auto: multiply on light surfaces, soft plate on inverted (e.g. footer) */
  blend?: "auto" | "multiply" | "normal" | "soft";
}) {
  const blendMode =
    blend === "multiply" || (blend === "auto" && !inverted)
      ? "mix-blend-multiply"
      : "";

  const softPlate =
    blend === "soft" || (blend === "auto" && inverted)
      ? "bg-white/90 backdrop-blur-[2px] p-1 shadow-sm ring-1 ring-white/40"
      : "bg-transparent";

  const inner = (
    <>
      <span
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden rounded-xl shrink-0",
          softPlate,
        )}
      >
        <Image
          src="/logo.jpg"
          alt="Al-Ibaanah Islamic Foundation"
          width={56}
          height={56}
          className={cn(
            "w-11 h-11 sm:w-12 sm:h-12 object-contain object-center",
            blendMode,
            // Soft edge so the photo backdrop fades into the header instead of a hard square
            "[mask-image:radial-gradient(closest-side,black_62%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,black_62%,transparent_100%)]",
            markClassName,
          )}
          priority
        />
      </span>
      {showWordmark ? (
        <div className="hidden sm:block leading-tight">
          <div
            className={cn(
              "text-[15px] font-semibold font-heading",
              inverted ? "text-white" : "text-brand-red",
            )}
          >
            Al-Ibaanah
          </div>
          <div
            className={cn(
              "text-[10px] tracking-[0.18em] uppercase",
              inverted ? "text-white/70" : "text-brand-muted",
            )}
          >
            Islamic Foundation
          </div>
        </div>
      ) : null}
    </>
  );

  if (!linked) {
    return <span className={cn("flex items-center gap-3 shrink-0", className)}>{inner}</span>;
  }

  return (
    <Link href="/" className={cn("flex items-center gap-3 shrink-0 group", className)}>
      {inner}
    </Link>
  );
}
