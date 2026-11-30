"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Users,
  Globe2,
  Compass,
  FileText,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/business-info";
import { OverseasGlobe3D } from "@/components/home/OverseasGlobe3D";
import { Tilt3DCard } from "@/components/common/Tilt3DCard";

const SERVICE_ICONS = [
  Briefcase,
  Users,
  Globe2,
  Compass,
  FileText,
  GraduationCap,
];

const SERVICE_IMAGES = [
  "/images/recruitment-office.jpg",
  "/images/manpower-placement.jpg",
  "/images/overseas-global.jpg",
  "/images/career-counselling.jpg",
  "/images/contact-office.jpg",
  "/images/overseas-education.jpg",
];

export function ServicesEditorial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = BUSINESS_INFO.services[activeIndex];
  const ActiveIcon = SERVICE_ICONS[activeIndex] ?? Briefcase;

  return (
    <>
      {/* Mobile & Tablet stacked layout: all 6 services with imagery and glassmorphism */}
      <div className="grid gap-5 sm:grid-cols-2 lg:hidden">
        {BUSINESS_INFO.services.map((service, idx) => {
          const Icon = SERVICE_ICONS[idx] ?? Briefcase;
          return (
            <div
              key={service.index}
              className="glass-light flex flex-col justify-between p-5 sm:p-6 space-y-3.5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-mono text-[#C84B31]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {service.index}
                  </span>
                  <span className="font-mono text-[11px] text-[#5C5A55] uppercase">
                    {service.focus}
                  </span>
                </div>
                <div className="relative h-36 w-full overflow-hidden border border-[#CFC9BC]/80">
                  <Image
                    src={SERVICE_IMAGES[idx] ?? "/images/recruitment-office.jpg"}
                    alt={service.title}
                    fill
                    sizes="(min-width: 640px) 46vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[#141413]">{service.title}</h3>
                <p className="text-sm leading-relaxed text-[#5C5A55]">{service.summary}</p>
              </div>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 pt-2 text-xs font-semibold tracking-[0.14em] text-[#141413] uppercase hover:text-[#C84B31]"
              >
                Enquire
                <ArrowRight className="h-3.5 w-3.5 text-[#C84B31]" aria-hidden="true" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Desktop interactive editorial index + frosted glass detail panel */}
      <div className="hidden gap-12 lg:grid lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-6">
          {BUSINESS_INFO.services.map((service, idx) => {
            const isActive = idx === activeIndex;
            const Icon = SERVICE_ICONS[idx] ?? Briefcase;
            return (
              <button
                key={service.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group flex w-full items-center justify-between px-4 py-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#C84B31] ${
                  isActive
                    ? "glass-light border-[#C84B31]/45"
                    : "border border-transparent border-b-[#CFC9BC]/70 hover:bg-[#FAF9F6]/60"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-mono text-xs tracking-wider ${
                      isActive ? "text-[#C84B31]" : "text-[#5C5A55]"
                    }`}
                  >
                    {service.index}
                  </span>
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive ? "text-[#C84B31]" : "text-[#5C5A55]/75 group-hover:text-[#141413]"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-serif text-2xl transition-transform duration-300 ${
                      isActive
                        ? "translate-x-1 text-[#141413]"
                        : "text-[#5C5A55] group-hover:translate-x-1 group-hover:text-[#141413]"
                    }`}
                  >
                    {service.title}
                  </span>
                </div>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-all ${
                    isActive
                      ? "translate-x-0 text-[#C84B31] opacity-100"
                      : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <Tilt3DCard maxTilt={3} scaleOnHover={1.005} className="lg:col-span-6">
          <div className="glass-light flex h-full flex-col justify-between p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#CFC9BC]/80 pb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#C84B31] uppercase">
                    <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    Service {activeService.index}
                  </span>
                  <span className="text-xs font-medium tracking-[0.12em] text-[#5C5A55] uppercase">
                    {activeService.focus}
                  </span>
                </div>

                <h3 className="font-serif text-4xl text-[#141413]">{activeService.title}</h3>
                <p className="text-base leading-relaxed text-[#5C5A55]">
                  {activeService.summary}
                </p>

                <div className="group relative mt-4 h-48 w-full overflow-hidden border border-[#CFC9BC]/80 bg-[#FAF9F6]">
                  <Image
                    src={SERVICE_IMAGES[activeIndex] ?? "/images/recruitment-office.jpg"}
                    alt={activeService.title}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      activeIndex === 2 || activeIndex === 5 ? "opacity-35" : "opacity-100"
                    }`}
                  />
                  {(activeIndex === 2 || activeIndex === 5) && (
                    <div className="relative z-10 h-full w-full">
                      <OverseasGlobe3D className="h-full w-full" />
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 border-t border-[#CFC9BC]/80 pt-6">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#141413] uppercase hover:text-[#C84B31]"
              >
                Enquire About {activeService.title}
                <ArrowRight className="h-3.5 w-3.5 text-[#C84B31]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Tilt3DCard>
      </div>
    </>
  );
}
