import React from "react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for D V Consultancy, Nagpur.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EE] text-[#141413]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs tracking-[0.2em] text-[#C84B31] uppercase">
          Legal &amp; Governance
        </span>
        <h1 className="font-serif text-4xl text-[#141413]">Terms of Use</h1>
        <p className="text-sm leading-relaxed text-[#5C5A55]">
          D V Consultancy provides recruitment assistance, domestic manpower placement,
          career counselling, resume and interview guidance, and overseas guidance from Nagpur,
          Maharashtra. We do not guarantee job placement, university admission, or visa
          approval.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
