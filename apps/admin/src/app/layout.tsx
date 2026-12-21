import type { Metadata } from "next";
import "./globals.css";
import AdminShell from "@/components/layout/AdminShell";

export const metadata: Metadata = {
  title: "ALIF Admin Portal",
  description: "Administrative portal for Al-Ibaanah Islamic Foundation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
