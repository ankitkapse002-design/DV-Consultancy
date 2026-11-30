import React from "react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy and data handling notice for D V Consultancy, Nagpur.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EE] text-[#141413]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs tracking-[0.2em] text-[#C84B31] uppercase">
          Legal &amp; Governance
        </span>
        <h1 className="font-serif text-4xl text-[#141413]">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-[#5C5A55]">
          D V Consultancy respects your privacy. Information submitted through our contact
          enquiry form (such as your name, phone number, email address, and message) is used
          solely to respond to your recruitment, career counselling, or overseas guidance
          enquiry.
        </p>
        <p className="text-sm leading-relaxed text-[#5C5A55]">
          We do not sell personal contact information to third-party marketers. You may request
          correction or deletion of your enquiry details at any time by contacting our Nagpur
          office.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
