import React from "react";
import { cn } from "@/lib/utils";

export type DvLogoVariant =
  | "primary"
  | "monogram"
  | "horizontal"
  | "vertical"
  | "black"
  | "white"
  | "monochrome";

interface DvLogoProps {
  variant?: DvLogoVariant;
  className?: string;
  showTagline?: boolean;
}

export function DvMonogram({
  ink = "#141413",
  accent = "#C84B31",
  className = "h-10 w-10",
}: {
  ink?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural D frame */}
      <path
        d="M14 14H28C37.9411 14 46 22.0589 46 32C46 41.9411 37.9411 50 28 50H14V14Z"
        stroke={ink}
        strokeWidth="4.75"
        strokeLinejoin="miter"
      />
      {/* Forward-breaking V aperture */}
      <path
        d="M24 23L34 42L52 14"
        stroke={accent}
        strokeWidth="4.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function DvLogo({
  variant = "horizontal",
  className,
  showTagline = false,
}: DvLogoProps) {
  const isWhite = variant === "white";
  const isBlack = variant === "black";
  const isMono = variant === "monochrome";

  const ink = isWhite ? "#F5F3EE" : "#141413";
  const accent = isWhite ? "#F5F3EE" : isBlack || isMono ? "#141413" : "#C84B31";
  const sub = isWhite ? "#CFC9BC" : "#5C5A55";

  if (variant === "monogram") {
    return <DvMonogram ink={ink} accent={accent} className={cn("h-10 w-10", className)} />;
  }

  if (variant === "vertical") {
    return (
      <div className={cn("inline-flex flex-col items-center gap-2.5 text-center", className)}>
        <DvMonogram ink={ink} accent={accent} className="h-12 w-12" />
        <div>
          <span
            className="block font-display text-base font-semibold tracking-[0.14em] uppercase"
            style={{ color: ink }}
          >
            D V Consultancy
          </span>
          {showTagline && (
            <span
              className="mt-0.5 block text-[10px] tracking-[0.18em] uppercase"
              style={{ color: sub }}
            >
              Nagpur • Recruitment &amp; Guidance
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <DvMonogram ink={ink} accent={accent} className="h-9 w-9 shrink-0" />
      <div className="leading-none">
        <span
          className="block font-display text-sm font-semibold tracking-[0.12em] uppercase sm:text-base"
          style={{ color: ink }}
        >
          D V Consultancy
        </span>
        {showTagline && (
          <span
            className="mt-1 hidden text-[10px] tracking-[0.16em] uppercase sm:block"
            style={{ color: sub }}
          >
            Nagpur • Recruitment &amp; Guidance
          </span>
        )}
      </div>
    </div>
  );
}
