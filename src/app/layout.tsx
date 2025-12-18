// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nexus – Unified AI Engagement Platform",
  description:
    "Nexus is the offline-first, AI-native audience engagement layer for presentations, classrooms, and large-scale events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <header className="border-b border-slate-800 bg-slate-950/80 sticky top-0 z-20 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <div className="text-xl font-semibold tracking-tight">
              <span className="text-indigo-400">Nexus</span>
              <span className="text-slate-300"> Pro</span>
            </div>
            <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
              <a href="/" className="hover:text-white">
                Home
              </a>
              <a href="#product" className="hover:text-white">
                Product
              </a>
              <a href="#solutions" className="hover:text-white">
                Solutions
              </a>
              <a href="/pricing" className="hover:text-white">
                Pricing
              </a>
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
            </nav>
            <div className="flex gap-3">
              <a
                href="#contact"
                className="hidden rounded-md border border-slate-600 px-3 py-1.5 text-sm text-slate-100 md:inline-block hover:border-slate-400"
              >
                Book a demo
              </a>
              <a
                href="#hero-cta"
                className="rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-400"
              >
                Get started free
              </a>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
        <footer className="border-t border-slate-800 py-6 mt-10 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Nexus. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
