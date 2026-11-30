"use client";

import React, { useEffect } from "react";
import { ErrorStateCard } from "@/components/errors/ErrorStateCard";
import { logEvent } from "@/lib/logger";

export default function SegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logEvent("error", "Route rendering error caught by boundary", {
      code: error.digest ?? "SEGMENT_ERROR",
    });
  }, [error]);

  return (
    <ErrorStateCard
      code="Error 500"
      title="Something went wrong."
      description="We encountered an unexpected issue while loading this section. Please try again or return to the homepage."
      onRetry={reset}
    />
  );
}
