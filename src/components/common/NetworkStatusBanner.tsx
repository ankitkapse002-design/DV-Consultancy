"use client";

import React, { useEffect, useState } from "react";
import { WifiOff, Wifi } from "lucide-react";

export function NetworkStatusBanner() {
  const [isOffline, setIsOffline] = useState(false);
  const [justReconnected, setJustReconnected] = useState(false);

  useEffect(() => {
    setIsOffline(!navigator.onLine);

    const handleOffline = () => {
      setIsOffline(true);
      setJustReconnected(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setJustReconnected(true);
      setTimeout(() => setJustReconnected(false), 4000);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (!isOffline && !justReconnected) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`border-b px-4 py-2.5 text-xs font-medium ${
        isOffline
          ? "border-[#C84B31] bg-[#141413] text-[#F5F3EE]"
          : "border-emerald-700 bg-emerald-950 text-emerald-100"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {isOffline ? (
            <>
              <WifiOff className="h-3.5 w-3.5 text-[#C84B31]" aria-hidden="true" />
              <span>Unable to connect. Please check your internet connection.</span>
            </>
          ) : (
            <>
              <Wifi className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Connection restored.</span>
            </>
          )}
        </div>
        {isOffline && (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="underline hover:text-[#C84B31]"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
