export function Placeholder({
  title,
  detail,
}: {
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-[#4C9BC4] bg-white p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4C9BC4]">Placeholder</p>
      <h3 className="mt-1 font-heading text-lg font-bold text-[#1C1C1C]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#333333]">{detail}</p>
    </div>
  );
}
