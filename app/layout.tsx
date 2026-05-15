import type { Metadata } from "next";
import Link from "next/link";
import { Toaster } from "sonner";
import { Logo } from "@/components/Logo";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMINO Resto & Café",
  description: "Website fullstack AMINO Resto & Café dengan menu, checkout, booking, realtime order, review, dan admin dashboard."
};

const nav = [
  ["Menu", "/menu"], ["Booking", "/booking"], ["Gallery", "/gallery"], ["Reviews", "/reviews"], ["About", "/about"], ["Contact", "/contact"]
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <header className="sticky top-0 z-50 border-b border-[#d9a44133] bg-[#140d09dd] backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
            <Link href="/" className="font-black text-[#f6d681]">
              <Logo />
            </Link>
            <nav className="hidden gap-5 text-sm text-[#fff1d2] md:flex">
              {nav.map(([label, href]) => <Link key={href} href={href} className="hover:text-[#d9a441]">{label}</Link>)}
            </nav>
            <div className="flex gap-2 text-sm">
              <Link className="btn-outline px-4 py-2" href="/cart">Cart</Link>
              <Link className="btn-gold px-4 py-2" href="/auth/login">Login</Link>
            </div>
          </div>
        </header>
        {children}
        <footer className="border-t border-[#d9a44133] px-4 py-10 text-center text-sm text-[#fff1d2aa]">
          <p>© {new Date().getFullYear()} AMINO Resto & Café. Crafted for premium dine-in and delivery experience.</p>
        </footer>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
