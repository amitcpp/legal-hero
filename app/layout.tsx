import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Legal Work Platform — Manage Every Part of Your Legal Work",
  description:
    "Track matters, coordinate schedules, manage clients, centralise documents, and handle communication — all in one system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full font-[family-name:var(--font-jakarta)]">
        {children}
      </body>
    </html>
  );
}
