import { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <section className="bg-[#F3F8FC] border-b border-[#D5E8F4]">
      <div className={`max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-16 ${centered ? "text-center" : ""}`}>
        <p className="text-[12px] tracking-[0.18em] uppercase text-[#C4471C] font-semibold">{eyebrow}</p>
        <h1 className={`mt-3 text-[36px] sm:text-[48px] leading-[1.08] font-heading font-bold text-[#C4471C] ${centered ? "mx-auto" : ""} max-w-3xl`}>
          {title}
        </h1>
        {description ? (
          <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-[#333333] ${centered ? "mx-auto" : ""}`}>
            {description}
          </p>
        ) : null}
        {actions ? <div className={`mt-7 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>{actions}</div> : null}
      </div>
    </section>
  );
}
