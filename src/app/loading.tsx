import React from "react";
import { DvLogo } from "@/components/brand/DvLogo";

export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#F5F3EE] px-4 text-[#141413]"
      role="status"
      aria-live="polite"
    >
      <DvLogo variant="monogram" className="h-12 w-12 animate-pulse" />
      <p className="font-mono text-xs tracking-[0.18em] text-[#5C5A55] uppercase">
        Please wait while we load this page...
      </p>
    </div>
  );
}
