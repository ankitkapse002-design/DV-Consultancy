import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EE] text-[#141413]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
        <span className="font-mono text-xs tracking-[0.22em] text-[#C84B31] uppercase">
          Error 404
        </span>
        <h1 className="mt-3 font-serif text-5xl text-[#141413] sm:text-6xl">
          Page Not Found.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C5A55]">
          The page you are looking for may have moved or is no longer available. Return to the
          D V Consultancy homepage to explore our services or get in touch.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 bg-[#141413] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#C84B31]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
