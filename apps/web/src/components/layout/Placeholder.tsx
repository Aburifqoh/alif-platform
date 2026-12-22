export function Placeholder({
  title,
  detail,
}: {
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-[#D5E8F4] bg-white p-5">
      <h3 className="font-heading text-lg font-bold text-[#1C1C1C]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#333333]">{detail}</p>
    </div>
  );
}
