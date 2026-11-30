import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollPortalEntrance } from "@/components/home/ScrollPortalEntrance";
import { HeroConnection3D } from "@/components/home/HeroConnection3D";
import { AboutArchitecture3D } from "@/components/home/AboutArchitecture3D";
import { ParallaxBackdrop } from "@/components/home/ParallaxBackdrop";
import { Tilt3DCard } from "@/components/common/Tilt3DCard";
import { DvLogo } from "@/components/brand/DvLogo";
import { ServicesEditorial } from "@/components/home/ServicesEditorial";
import { ContactSection } from "@/components/home/ContactSection";
import { BUSINESS_INFO } from "@/lib/business-info";

const WHO_WE_HELP = [
  {
    audience: "Job Seekers",
    summary:
      "Freshers and experienced professionals looking for suitable local or pan-India roles, resume refinement, and interview preparation.",
    cta: "Seek Opportunities",
    href: "/?intent=candidate#contact",
  },
  {
    audience: "Employers",
    summary:
      "Organizations seeking dependable, pre-screened candidates across technical, operational, administrative, and corporate functions.",
    cta: "Discuss Hiring Needs",
    href: "/?intent=employer#contact",
  },
  {
    audience: "Overseas Job Aspirants",
    summary:
      "Skilled professionals and technicians seeking transparent guidance on international employment pathways and credential readiness.",
    cta: "Overseas Job Guidance",
    href: "/?intent=overseas_job#contact",
  },
  {
    audience: "Students & Parents",
    summary:
      "Families exploring overseas education options, university shortlisting, documentation checklists, and realistic application timelines.",
    cta: "Education Guidance",
    href: "/?intent=overseas_education#contact",
  },
] as const;

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EE] text-[#141413]">
      <ScrollPortalEntrance />
      <SiteHeader />

      <main className="flex-1">
        {/* HERO SECTION with Editorial Corporate Backdrop, Glass Panel & Interactive 3D Stage */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-[#CFC9BC] py-12 sm:py-18 lg:py-24"
        >
          <ParallaxBackdrop
            src="/images/hero-corporate.jpg"
            depth={12}
            priority
            className="opacity-45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F5F3EE]/92 via-[#F5F3EE]/78 to-[#F5F3EE]/58"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="glass-light p-6 sm:p-9 lg:col-span-7 lg:p-10">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#C84B31] uppercase sm:text-xs">
                  Nagpur • Maharashtra • Recruitment &amp; Career Consultancy
                </span>
                <h1 className="mt-4 font-serif text-3xl leading-[1.08] font-normal tracking-tight text-[#141413] sm:text-5xl lg:text-[4.25rem]">
                  Connecting Ambition{" "}
                  <span className="italic text-[#C84B31]">With</span> Opportunity.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5A55] sm:text-lg">
                  D V Consultancy helps job seekers and employers connect through recruitment
                  assistance, career guidance, and professional placement services.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <Link
                    href="/?intent=candidate#contact"
                    className="inline-flex w-full items-center justify-center gap-3 bg-[#141413] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#C84B31] sm:w-auto"
                  >
                    I Am Looking for Opportunities
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/?intent=employer#contact"
                    className="glass-light glass-light-interactive inline-flex w-full items-center justify-center gap-3 px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#141413] uppercase sm:w-auto"
                  >
                    I Am Hiring
                    <ArrowRight className="h-4 w-4 text-[#C84B31]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* 3D Dimensional Connection Environment */}
              <div className="lg:col-span-5">
                <div className="glass-light relative h-[290px] w-full overflow-hidden sm:h-[380px] lg:h-[420px]">
                  <HeroConnection3D />
                  <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2.5 border border-[#CFC9BC]/80 bg-[#FAF9F6]/85 px-3 py-1.5 backdrop-blur-sm">
                    <DvLogo variant="monogram" className="h-5 w-5" />
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#5C5A55] uppercase">
                      People • Possibilities • Nagpur
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT D V CONSULTANCY with Pointer-Parallax Editorial Office Backdrop & 3D Architecture */}
        <section id="about" className="relative overflow-hidden bg-[#141413] py-18 text-[#F5F3EE] sm:py-24">
          <ParallaxBackdrop
            src="/images/recruitment-office.jpg"
            depth={16}
            className="opacity-20"
          />
          <AboutArchitecture3D />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#141413]/68"
          />

          <div className="relative mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C84B31] uppercase">
                About Us
              </span>
              <h2 className="mt-3 font-serif text-3xl leading-snug font-normal sm:text-4xl">
                Recruitment rooted in human understanding, not automated volume.
              </h2>
            </div>

            <div className="glass-dark space-y-5 p-6 text-base leading-relaxed text-[#CFC9BC] sm:p-8 lg:col-span-7">
              <p>
                Finding the right role — or the right person for a critical team — rarely happens
                through impersonal mass listings alone. At D V Consultancy, we approach
                recruitment and career guidance as a personal, consultative responsibility.
              </p>
              <p>
                Operating from Nagpur, Maharashtra, we support candidates across career stages:
                from freshers seeking their first professional footing to experienced specialists
                evaluating domestic or overseas opportunities, as well as students preparing for
                international education.
              </p>
              <p>
                For employers, we take time to understand operational context, role expectations,
                and workplace culture before coordinating suitable candidates.
              </p>
            </div>
          </div>
        </section>

        {/* OUR SERVICES */}
        <section id="services" className="relative overflow-hidden border-b border-[#CFC9BC] py-16 sm:py-24">
          <ParallaxBackdrop
            src="/images/manpower-placement.jpg"
            depth={10}
            className="opacity-18"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#F5F3EE]/86"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C84B31] uppercase">
                Our Services
              </span>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#141413] sm:text-5xl">
                How We Assist You.
              </h2>
            </div>

            <ServicesEditorial />
          </div>
        </section>

        {/* WHO WE HELP */}
        <section className="relative overflow-hidden border-b border-[#CFC9BC] bg-[#FAF9F6] py-16 sm:py-24">
          <ParallaxBackdrop
            src="/images/overseas-education.jpg"
            depth={10}
            className="opacity-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#FAF9F6]/86"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C84B31] uppercase">
                Who We Help
              </span>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#141413] sm:text-5xl">
                Clear Pathways for Every Visitor.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHO_WE_HELP.map((item, idx) => (
                <Tilt3DCard key={item.audience} className="h-full" maxTilt={5}>
                  <div className="glass-light glass-light-interactive flex h-full flex-col justify-between p-6">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-[#C84B31]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl text-[#141413]">{item.audience}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">
                        {item.summary}
                      </p>
                    </div>
                    <Link
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C84B31] uppercase hover:text-[#141413]"
                    >
                      {item.cta}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES WE SERVE */}
        <section id="industries" className="relative overflow-hidden border-b border-[#CFC9BC] py-16 sm:py-24">
          <ParallaxBackdrop
            src="/images/industries-workspace.jpg"
            depth={12}
            className="opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#F5F3EE]/86"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs tracking-[0.22em] text-[#C84B31] uppercase">
                  Industries We Serve
                </span>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#141413] sm:text-5xl">
                  Cross-Sector Reach.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5C5A55]">
                Our recruitment and placement assistance spans corporate offices, technical
                plants, healthcare institutions, and customer operations.
              </p>
            </div>

            <div className="glass-light divide-y divide-[#CFC9BC]/80 px-4 sm:px-6">
              {BUSINESS_INFO.industries.map((ind, idx) => (
                <div
                  key={ind.name}
                  className="group grid items-baseline gap-2 py-4.5 transition-colors duration-200 hover:bg-[#FAF9F6]/65 sm:grid-cols-12 sm:px-3"
                >
                  <span className="font-mono text-xs text-[#C84B31] transition-transform duration-200 group-hover:translate-x-0.5 sm:col-span-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl text-[#141413] transition-transform duration-200 group-hover:translate-x-1 sm:col-span-5 sm:text-2xl">
                    {ind.name}
                  </h3>
                  <p className="text-sm text-[#5C5A55] sm:col-span-6">{ind.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US with Grounded Editorial Mentoring Visual */}
        <section className="relative overflow-x-clip border-b border-[#CFC9BC] bg-[#FAF9F6] py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="glass-light space-y-6 p-6 sm:p-8 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <div>
                <span className="font-mono text-xs tracking-[0.22em] text-[#C84B31] uppercase">
                  Why Choose Us
                </span>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-normal text-[#141413] sm:text-4xl">
                  Clarity, Coordination, and Genuine Intent.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5C5A55]">
                  We do not rely on exaggerated promises. Our value lies in attentive listening,
                  honest guidance, and dependable follow-through.
                </p>
              </div>

              <div className="relative h-52 w-full overflow-hidden border border-[#CFC9BC] sm:h-56">
                <ParallaxBackdrop
                  src="/images/career-counselling.jpg"
                  alt="Career counselling and mentoring conversation at D V Consultancy"
                  depth={10}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="opacity-100"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {BUSINESS_INFO.whyChooseUs.map((item, idx) => (
                <div
                  key={item.title}
                  className="glass-light glass-light-interactive p-5 sm:p-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C84B31]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-[#141413] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C5A55]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR APPROACH */}
        <section id="approach" className="relative overflow-hidden bg-[#141413] py-16 text-[#F5F3EE] sm:py-24">
          <ParallaxBackdrop
            src="/images/overseas-global.jpg"
            depth={14}
            className="opacity-22"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#141413]/78"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C84B31] uppercase">
                Our Approach
              </span>
              <h2 className="mt-2 font-serif text-3xl font-normal sm:text-5xl">
                Understand. Connect. Guide. Progress.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BUSINESS_INFO.approach.map((stage) => (
                <Tilt3DCard
                  key={stage.step}
                  className="h-full"
                  maxTilt={5.5}
                  glareColor="rgba(200, 75, 49, 0.16)"
                >
                  <div className="glass-dark h-full space-y-3 p-6">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#C84B31]">
                      STEP {stage.step}
                    </span>
                    <h3 className="font-serif text-3xl text-[#F5F3EE]">{stage.title}</h3>
                    <p className="text-sm leading-relaxed text-[#CFC9BC]/85">
                      {stage.description}
                    </p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & ENQUIRY */}
        <section id="contact" className="relative overflow-hidden py-16 sm:py-24">
          <ParallaxBackdrop
            src="/images/contact-office.jpg"
            depth={10}
            className="opacity-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#F5F3EE]/82"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ContactSection />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
