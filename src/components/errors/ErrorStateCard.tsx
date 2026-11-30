"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft, Mail } from "lucide-react";
import { DvLogo } from "@/components/brand/DvLogo";

interface ErrorStateCardProps {
  code: string;
  title: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
  showContact?: boolean;
}

export function ErrorStateCard({
  code,
  title,
  description,
  onRetry,
  retryLabel = "Try Again",
  showContact = true,
}: ErrorStateCardProps) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F5F3EE] px-4 py-16 text-[#141413]">
      <div className="w-full max-w-xl border border-[#CFC9BC] bg-[#FAF9F6] p-8 sm:p-12">
        <div className="flex items-center justify-between border-b border-[#CFC9BC] pb-6">
          <DvLogo variant="horizontal" />
          <span className="font-mono text-xs tracking-[0.2em] text-[#C84B31] uppercase">
            {code}
          </span>
        </div>

        <h1 className="mt-8 font-serif text-3xl text-[#141413] sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">{description}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 bg-[#C84B31] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#A63A23]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {retryLabel}
            </button>
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#141413] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#1F1F1D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Go to Homepage
          </Link>
          {showContact && (
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border border-[#CFC9BC] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#141413] uppercase transition-colors hover:border-[#141413]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C84B31]" aria-hidden="true" />
              Contact Us
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
