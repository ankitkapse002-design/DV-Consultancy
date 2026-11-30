"use client";

import React, { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  Send,
  AlertCircle,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business-info";

interface FieldErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
  consentGiven?: string;
}

export function ContactSection() {
  const [enquiryType, setEnquiryType] = useState("candidate_counselling");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    const syncIntent = () => {
      const params = new URLSearchParams(window.location.search);
      const intent = params.get("intent");
      if (intent === "employer") setEnquiryType("employer_hiring");
      else if (intent === "overseas_job") setEnquiryType("overseas_job");
      else if (intent === "overseas_education") setEnquiryType("overseas_education");
      else if (intent === "candidate") setEnquiryType("candidate_counselling");
    };
    syncIntent();
    window.addEventListener("popstate", syncIntent);
    return () => window.removeEventListener("popstate", syncIntent);
  }, []);

  const validateClient = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      errs.phone = "Please enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      errs.message = "Please enter at least 10 characters describing your enquiry.";
    }
    if (!consentGiven) {
      errs.consentGiven = "Please confirm your privacy consent before submitting.";
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting" || honeypot) return;

    const clientErrs = validateClient();
    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      setStatus("error");
      setErrorMsg("Please check the highlighted fields.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setErrorMsg("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          enquiryType,
          fullName,
          email,
          phone,
          city: "Nagpur",
          message,
          website: honeypot,
          consentGiven,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("error");
        if (data.fieldErrors) {
          setFieldErrors({
            fullName: data.fieldErrors.fullName?.[0],
            phone: data.fieldErrors.phone?.[0],
            email: data.fieldErrors.email?.[0],
            message: data.fieldErrors.message?.[0],
            consentGiven: data.fieldErrors.consentGiven?.[0],
          });
        }
        if (res.status === 429) {
          setErrorMsg("Too many attempts. Please wait before trying again.");
        } else if (res.status >= 500) {
          setErrorMsg("We're temporarily unavailable. Please try again shortly.");
        } else {
          setErrorMsg(data.error || "Please check the highlighted fields.");
        }
        return;
      }

      if (data.ok) {
        setStatus("done");
      } else {
        setStatus("error");
        setErrorMsg("Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      if (err instanceof DOMException && err.name === "AbortError") {
        setErrorMsg("The request took too long. Please try again.");
      } else {
        setErrorMsg("Unable to connect. Please check your internet connection.");
      }
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="glass-light space-y-7 p-6 sm:p-8 lg:col-span-5">
        <div>
          <span className="font-mono text-xs tracking-[0.2em] text-[#C84B31] uppercase">
            Contact &amp; Enquiries
          </span>
          <h2 className="mt-3 font-serif text-3xl text-[#141413] sm:text-4xl">
            Visit or Write to Us in Nagpur.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5A55]">
            Whether you are exploring career opportunities, hiring for your organization, or
            seeking overseas guidance, our team is ready to listen.
          </p>
        </div>

        <div className="space-y-5 border-t border-[#CFC9BC]/80 pt-6 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C84B31]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#141413]">{BUSINESS_INFO.name}</p>
              <p className="mt-0.5 text-[#5C5A55]">
                {BUSINESS_INFO.address.line1}
                <br />
                {BUSINESS_INFO.address.line2}
                <br />
                {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state},{" "}
                {BUSINESS_INFO.address.country}
              </p>
              <a
                href={BUSINESS_INFO.address.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-[#C84B31] uppercase hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {BUSINESS_INFO.contact.phone && (
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-[#C84B31]" aria-hidden="true" />
              <a
                href={`tel:${BUSINESS_INFO.contact.phone}`}
                className="font-medium text-[#141413] hover:text-[#C84B31]"
              >
                {BUSINESS_INFO.contact.phone}
              </a>
            </div>
          )}

          {BUSINESS_INFO.contact.whatsapp && (
            <div className="flex items-center gap-3">
              <MessageSquare className="h-4 w-4 shrink-0 text-[#C84B31]" aria-hidden="true" />
              <a
                href={`https://wa.me/${BUSINESS_INFO.contact.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#141413] hover:text-[#C84B31]"
              >
                WhatsApp D V Consultancy
              </a>
            </div>
          )}

          {BUSINESS_INFO.contact.email && (
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[#C84B31]" aria-hidden="true" />
              <a
                href={`mailto:${BUSINESS_INFO.contact.email}`}
                className="font-medium text-[#141413] hover:text-[#C84B31]"
              >
                {BUSINESS_INFO.contact.email}
              </a>
            </div>
          )}

          <p className="border-l-2 border-[#C84B31] bg-[#FAF9F6] px-3.5 py-2.5 text-xs text-[#5C5A55]">
            {BUSINESS_INFO.verificationNote}
          </p>
        </div>
      </div>

      <div className="glass-light p-6 sm:p-8 lg:col-span-7">
        {status === "done" ? (
          <div className="flex h-full flex-col justify-center space-y-3 py-8">
            <div className="flex items-center gap-2 font-serif text-2xl text-[#141413]">
              <CheckCircle2 className="h-6 w-6 text-[#C84B31]" aria-hidden="true" />
              Your enquiry has been submitted successfully.
            </div>
            <p className="text-sm leading-relaxed text-[#5C5A55]">
              Thank you, {fullName}. Your enquiry has been recorded for D V Consultancy&apos;s
              Nagpur desk.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label
                htmlFor="c-type"
                className="block text-xs font-semibold tracking-wider text-[#141413] uppercase"
              >
                How can we assist you?
              </label>
              <select
                id="c-type"
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value)}
                className="glass-input mt-2 w-full px-3.5 py-2.5 text-sm text-[#141413]"
              >
                <option value="candidate_counselling">
                  Looking for employment / career counselling
                </option>
                <option value="employer_hiring">
                  Looking for suitable candidates (Employer)
                </option>
                <option value="overseas_job">
                  Interested in overseas recruitment guidance
                </option>
                <option value="overseas_education">
                  Interested in overseas education guidance
                </option>
                <option value="general">General enquiry</option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="c-name"
                  className="block text-xs font-semibold tracking-wider text-[#141413] uppercase"
                >
                  Full Name <span className="text-[#C84B31]">*</span>
                </label>
                <input
                  id="c-name"
                  type="text"
                  maxLength={120}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  className="glass-input mt-2 w-full px-3.5 py-2.5 text-sm"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs text-[#C84B31]">{fieldErrors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="c-phone"
                  className="block text-xs font-semibold tracking-wider text-[#141413] uppercase"
                >
                  Phone Number <span className="text-[#C84B31]">*</span>
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  className="glass-input mt-2 w-full px-3.5 py-2.5 text-sm"
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-[#C84B31]">{fieldErrors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="c-email"
                className="block text-xs font-semibold tracking-wider text-[#141413] uppercase"
              >
                Email Address <span className="text-[#C84B31]">*</span>
              </label>
              <input
                id="c-email"
                type="email"
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                className="glass-input mt-2 w-full px-3.5 py-2.5 text-sm"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-[#C84B31]">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="c-msg"
                className="block text-xs font-semibold tracking-wider text-[#141413] uppercase"
              >
                Message <span className="text-[#C84B31]">*</span>
              </label>
              <textarea
                id="c-msg"
                rows={4}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(fieldErrors.message)}
                placeholder="Share your background, hiring requirement, or guidance question..."
                className="glass-input mt-2 w-full px-3.5 py-2.5 text-sm"
              />
              {fieldErrors.message && (
                <p className="mt-1 text-xs text-[#C84B31]">{fieldErrors.message}</p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs text-[#5C5A55]">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 h-4 w-4 border-[#CFC9BC]"
                />
                I consent to D V Consultancy using these details solely to respond to my enquiry.
              </label>
              {fieldErrors.consentGiven && (
                <p className="mt-1 text-xs text-[#C84B31]">{fieldErrors.consentGiven}</p>
              )}
            </div>

            {status === "error" && errorMsg && (
              <div
                role="alert"
                className="flex items-center gap-2 border border-[#C84B31]/40 bg-[#C84B31]/10 px-3.5 py-2.5 text-xs font-medium text-[#A63A23]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center gap-2 bg-[#141413] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#C84B31] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {status === "submitting" ? "Submitting enquiry..." : "Send Enquiry"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
