"use client";

import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ErrorStateCard } from "@/components/errors/ErrorStateCard";
import { BUSINESS_INFO } from "@/lib/business-info";

export default function ServiceUnavailablePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EE] text-[#141413]">
      <SiteHeader />
      <main className="flex-1">
        <ErrorStateCard
          code="503 • Temporarily Unavailable"
          title="We're temporarily unavailable."
          description={`Please check back shortly. You can still reach ${BUSINESS_INFO.name} at ${BUSINESS_INFO.address.line1}, ${BUSINESS_INFO.address.line2}, ${BUSINESS_INFO.address.city}.`}
          onRetry={() => window.location.reload()}
          retryLabel="Refresh Page"
        />
      </main>
      <SiteFooter />
    </div>
  );
}
