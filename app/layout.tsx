import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiadási iránytű",
  description: "Szakértői segítség könyvkiadási döntésekhez.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu">
      <body className="bg-[#fafafa] text-[#111]">
        {children}
      </body>
    </html>
  );
}
