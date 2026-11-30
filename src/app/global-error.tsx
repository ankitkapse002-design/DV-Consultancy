"use client";

import React, { useEffect } from "react";
import { logEvent } from "@/lib/logger";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logEvent("critical", "Global root error boundary triggered", {
      code: error.digest ?? "GLOBAL_ERROR",
    });
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#F5F3EE] px-4 text-[#141413]">
        <div className="w-full max-w-lg border border-[#CFC9BC] bg-[#FAF9F6] p-8 sm:p-10">
          <p className="font-mono text-xs tracking-[0.2em] text-[#C84B31] uppercase">
            D V Consultancy • Recovery
          </p>
          <h1 className="mt-4 font-serif text-3xl text-[#141413]">
            Something went wrong.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">
            An unexpected application error occurred. Your data has not been lost. Please try
            reloading or return to the homepage.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="bg-[#C84B31] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F3EE] uppercase"
            >
              Try Again
            </button>
            <a
              href="/"
              className="bg-[#141413] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F3EE] uppercase"
            >
              Go to Homepage
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
