import Link from "next/link";

export function PortalSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F3F8FC]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link href="/portal" className="inline-flex text-sm font-semibold text-[#C4471C]">
          ← Back to dashboard
        </Link>
        <div>
          <h1 className="text-3xl font-heading font-bold text-[#C4471C]">{title}</h1>
          {description ? <p className="mt-2 text-sm text-[#333333]">{description}</p> : null}
        </div>
        <div className="bg-white rounded-3xl border border-[#D5E8F4] p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
