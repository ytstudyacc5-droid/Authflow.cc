import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

function BrandMark() {
  return (
    <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden">
      <Image
        src="https://www.image2url.com/r2/default/images/1776883179352-57ae60a0-abd7-4b24-a38d-1192039a302a.png"
        alt="authflow.cc icon"
        width={32}
        height={32}
        className="h-8 w-8 object-contain"
      />
    </span>
  );
}

function NavIcon({ children }: { children: ReactNode }) {
  return <span className="h-4 w-4 text-white/70">{children}</span>;
}

const navItems = [
  {
    href: "/#features",
    label: "Features",
    icon: (
      <>
        <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
        <path d="m7 16.5-4.74-2.85" />
        <path d="m7 16.5 5-3" />
        <path d="M7 16.5v5.17" />
        <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
        <path d="m17 16.5-5-3" />
        <path d="m17 16.5 4.74-2.85" />
        <path d="M17 16.5v5.17" />
        <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
        <path d="M12 8 7.26 5.15" />
        <path d="m12 8 4.74-2.85" />
        <path d="M12 13.5V8" />
      </>
    ),
  },
  {
    href: "/#comparison",
    label: "Comparison",
    icon: (
      <>
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <line x1="8" x2="16" y1="6" y2="6" />
        <line x1="16" x2="16" y1="14" y2="18" />
        <path d="M16 10h.01" />
        <path d="M12 10h.01" />
        <path d="M8 10h.01" />
        <path d="M12 14h.01" />
        <path d="M8 14h.01" />
        <path d="M12 18h.01" />
        <path d="M8 18h.01" />
      </>
    ),
  },
  {
    href: "/#pricing",
    label: "Pricing",
    icon: (
      <>
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </>
    ),
  },
  {
    href: "/#discovery",
    label: "Discovery",
    icon: (
      <>
        <path d="m21 21-4.34-4.34" />
        <circle cx="11" cy="11" r="8" />
      </>
    ),
  },
];

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between rounded-[26px] border border-white/8 bg-[rgba(25,14,37,0.84)] px-5 py-3 shadow-[0_22px_60px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.03)_inset,inset_0_1px_0_rgba(255,255,255,0.07),inset_0_-12px_24px_rgba(0,0,0,0.16)] backdrop-blur-[24px] sm:px-6">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <BrandMark />
          <span className="text-[17px] font-extrabold tracking-tight text-white">authflow.cc</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[14px] font-semibold text-white/68 transition hover:text-white"
            >
              <NavIcon>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  {item.icon}
                </svg>
              </NavIcon>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex h-10 items-center gap-2 rounded-full border border-white/8 bg-white/[0.04] px-4 text-sm font-semibold text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:bg-white/[0.07] focus:outline-none">
            <span className="text-[13px] font-bold tracking-wide text-white/90">US</span>
            <span>English</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 text-white/60"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/8 bg-white/[0.04] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:bg-white/[0.07] focus:outline-none"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
