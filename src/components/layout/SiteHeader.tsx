"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { DvLogo } from "@/components/brand/DvLogo";

const NAV_ITEMS = [
  { href: "/#home", id: "home", label: "Home" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#industries", id: "industries", label: "Industries" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:h-[4.25rem] sm:px-6 ${
          scrolled
            ? "border border-[#CFC9BC]/90 bg-[#F5F3EE]/92 shadow-[0_10px_30px_-14px_rgba(20,20,19,0.14)] backdrop-blur-md"
            : "border border-[#CFC9BC]/65 bg-[#FAF9F6]/75 shadow-[0_4px_20px_-12px_rgba(20,20,19,0.06)] backdrop-blur-sm"
        }`}
      >
        <Link href="/#home" aria-label="D V Consultancy Home">
          <DvLogo variant="horizontal" showTagline />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  isActive ? "text-[#141413]" : "text-[#5C5A55] hover:text-[#141413]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#C84B31] transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-[#141413] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#C84B31]"
          >
            Enquire Now
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center border border-[#CFC9BC] bg-white/80 p-2 text-[#141413] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="glass-light mx-auto mt-2 max-w-7xl px-5 py-6 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium tracking-[0.12em] uppercase ${
                  activeId === item.id ? "text-[#C84B31]" : "text-[#141413]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#C84B31] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F3EE] uppercase"
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
