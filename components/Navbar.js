"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ShieldCheck, Menu, X } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t, patients } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const anyAlert = patients.some((p) => p.fallStatus === "detected");

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/register", label: t.nav.register },
    { href: "/dashboard", label: t.nav.dashboard },
    { href: "/fall-detection", label: t.nav.fall },
    { href: "/emergency", label: t.nav.emergency },
    { href: "/medicine", label: t.nav.medicine },
    { href: "/helpers", label: t.nav.helpers },
    { href: "/assistant", label: t.nav.assistant },
  ];

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-offset-4"
        >
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
              anyAlert ? "bg-brand-red" : "bg-brand-blue"
            }`}
          >
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-slate-900">
              {t.brand}
            </span>
            <span className="hidden text-xs font-medium text-slate-500 sm:block">
              {t.brandTagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {links.map((item) => {
            const active = isActive(item.href);
            const isEmergency = item.href === "/emergency";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? isEmergency
                      ? "bg-brand-red text-white"
                      : "bg-brand-blueSoft text-brand-blue"
                    : isEmergency
                      ? "text-brand-red hover:bg-brand-redSoft"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: EN | JP Toggle + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-lg px-3 py-1.5 text-base font-bold transition-colors ${
                lang === "en"
                  ? "bg-brand-blue text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("ja")}
              aria-pressed={lang === "ja"}
              className={`rounded-lg px-3 py-1.5 text-base font-bold transition-colors ${
                lang === "ja"
                  ? "bg-brand-blue text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              JP
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 xl:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Nav */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 xl:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {links.map((item) => {
              const active = isActive(item.href);
              const isEmergency = item.href === "/emergency";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-xl font-semibold transition-colors ${
                    active
                      ? isEmergency
                        ? "bg-brand-red text-white"
                        : "bg-brand-blue text-white"
                      : isEmergency
                        ? "bg-brand-redSoft text-brand-red"
                        : "text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
