import type { Metadata } from "next";
import "@/styles/tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khang Tran | Frontend Engineer & Product Designer",
  description:
    "A premium portfolio landing page built around product taste, frontend craft, motion restraint, and modern interface engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
