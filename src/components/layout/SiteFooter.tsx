import React from "react";
import Link from "next/link";
import { DvLogo } from "@/components/brand/DvLogo";
import { BUSINESS_INFO } from "@/lib/business-info";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#CFC9BC] bg-[#141413] text-[#CFC9BC]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <DvLogo variant="white" />
            <p className="max-w-sm text-sm leading-relaxed text-[#CFC9BC]/80">
              A Nagpur-based recruitment, manpower placement, and career guidance consultancy
              connecting capable people with genuine organizational opportunities.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#F5F3EE] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#about" className="hover:text-[#F5F3EE]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#F5F3EE]">
                  What We Do
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="hover:text-[#F5F3EE]">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/#approach" className="hover:text-[#F5F3EE]">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[#F5F3EE]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="glass-dark p-6 md:col-span-4">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#F5F3EE] uppercase">
              Nagpur Office
            </h3>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[#CFC9BC]/85">
              {BUSINESS_INFO.address.line1}
              <br />
              {BUSINESS_INFO.address.line2}
              <br />
              {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state},{" "}
              {BUSINESS_INFO.address.country}
            </address>
            <p className="mt-3 text-xs text-[#CFC9BC]/60">{BUSINESS_INFO.verificationNote}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#CFC9BC]/15 pt-8 text-xs text-[#CFC9BC]/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} D V Consultancy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-[#F5F3EE]">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="hover:text-[#F5F3EE]">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
