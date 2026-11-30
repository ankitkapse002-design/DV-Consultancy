"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Minus,
  RotateCcw,
  Globe,
  ArrowLeft,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  MapPin,
} from "lucide-react";
import {
  CHAT_LOCALES,
  type ChatLocale,
  type FlowId,
} from "@/lib/chatbot/locales";
import { sanitizeText } from "@/lib/security";
import { BUSINESS_INFO } from "@/lib/business-info";
import { DvLogo } from "@/components/brand/DvLogo";

type Stage =
  | "lang_select"
  | "menu"
  | "info"
  | "talk_team"
  | "flow"
  | "summary"
  | "submitted";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const GREETING_SEEN_KEY = "dv_chat_greeting_seen_v2";

/**
 * Renders the complete DVbot.mp4 character on a genuinely transparent canvas
 * by sampling its corner background pixel and keying it out with smooth edge feathering.
 */
function TransparentBotCharacter({
  className = "h-24 w-24 sm:h-28 sm:w-28",
}: {
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      setFallback(true);
      return;
    }

    let rafId = 0;
    let bgR = -1;
    let bgG = -1;
    let bgB = -1;
    let lastVideoTime = -1;

    const hardThresholdSq = 34 * 34;
    const softThresholdSq = 58 * 58;
    const softSpan = 58 - 34;

    const renderFrame = () => {
      if (
        !document.hidden &&
        !video.paused &&
        video.readyState >= 2 &&
        video.videoWidth > 0 &&
        video.videoHeight > 0 &&
        video.currentTime !== lastVideoTime
      ) {
        lastVideoTime = video.currentTime;

        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = frame.data;

        // Sample corner pixel once to detect solid background color
        if (bgR < 0) {
          const idx = (2 * canvas.width + 2) * 4;
          const cornerA = data[idx + 3];
          if (cornerA > 20) {
            bgR = data[idx];
            bgG = data[idx + 1];
            bgB = data[idx + 2];
          } else {
            bgR = -2;
          }
        }

        if (bgR >= 0) {
          const len = data.length;
          for (let i = 0; i < len; i += 4) {
            const dr = data[i] - bgR;
            const dg = data[i + 1] - bgG;
            const db = data[i + 2] - bgB;
            const distSq = dr * dr + dg * dg + db * db;
            if (distSq < hardThresholdSq) {
              data[i + 3] = 0;
            } else if (distSq < softThresholdSq) {
              const alphaFactor = (Math.sqrt(distSq) - 34) / softSpan;
              data[i + 3] = (data[i + 3] * alphaFactor) | 0;
            }
          }
          ctx.putImageData(frame, 0, 0);
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (fallback) {
    return <DvLogo variant="monogram" className={className} />;
  }

  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      <video
        ref={videoRef}
        src="/brand/DVbot.mp4"
        autoPlay
        loop
        muted
        playsInline
        onError={() => setFallback(true)}
        className="pointer-events-none absolute h-px w-px opacity-0"
      />
      <canvas
        ref={canvasRef}
        className="h-full w-full bg-transparent object-contain"
      />
    </div>
  );
}

export function DvAssistant() {
  const pathname = usePathname();
  const [entranceReady, setEntranceReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [locale, setLocale] = useState<ChatLocale>("en");
  const [stage, setStage] = useState<Stage>("lang_select");
  const [activeFlow, setActiveFlow] = useState<FlowId | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    ok: boolean;
    persisted: boolean;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const t = CHAT_LOCALES[locale];

  // Track actual 3D entrance completion state
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    if (pathname !== "/") {
      setEntranceReady(true);
      return;
    }

    const win = window as Window & { __dvEntranceCompleted?: boolean };
    if (win.__dvEntranceCompleted) {
      setEntranceReady(true);
    }

    const onEntranceChange = (e: Event) => {
      const custom = e as CustomEvent<{ completed: boolean }>;
      const ready = Boolean(custom.detail?.completed);
      setEntranceReady(ready);
      if (!ready) {
        setIsOpen(false);
        setShowGreeting(false);
      }
    };

    window.addEventListener("dv:entrance-state", onEntranceChange);
    return () => window.removeEventListener("dv:entrance-state", onEntranceChange);
  }, [pathname]);

  // Show greeting only after homepage becomes visible (once per session)
  useEffect(() => {
    if (!entranceReady) return;
    const seen = sessionStorage.getItem(GREETING_SEEN_KEY) === "true";
    if (seen) return;

    const showTimer = setTimeout(() => {
      setShowGreeting(true);
      sessionStorage.setItem(GREETING_SEEN_KEY, "true");
    }, 450);

    const hideTimer = setTimeout(() => {
      setShowGreeting(false);
    }, 6200);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [entranceReady]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, stage, isTyping, isOpen]);

  const dismissGreeting = () => {
    setShowGreeting(false);
    sessionStorage.setItem(GREETING_SEEN_KEY, "true");
  };

  const openChat = () => {
    dismissGreeting();
    setIsOpen(true);
    setIsMinimized(false);
  };

  const pushBotMessage = (text: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}-${Math.random()}`, sender: "bot", text },
      ]);
    }, 240);
  };

  const pushUserMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}-${Math.random()}`, sender: "user", text },
    ]);
  };

  const handleSelectLanguage = (lang: ChatLocale) => {
    setLocale(lang);
    const pack = CHAT_LOCALES[lang];
    setStage("menu");
    setActiveFlow(null);
    setStepIndex(0);
    setAnswers({});
    setConsent(false);
    setSubmitResult(null);
    setMessages([{ id: `welcome-${Date.now()}`, sender: "bot", text: pack.welcome }]);
  };

  const handleRestart = () => {
    setStage("lang_select");
    setActiveFlow(null);
    setStepIndex(0);
    setAnswers({});
    setMessages([]);
    setInputValue("");
    setInputError(null);
    setConsent(false);
    setSubmitResult(null);
  };

  const handleMenuPick = (id: FlowId | "info" | "talk_team", label: string) => {
    pushUserMessage(label);
    if (id === "info") {
      setStage("info");
      return;
    }
    if (id === "talk_team") {
      setStage("talk_team");
      return;
    }

    setActiveFlow(id);
    setStepIndex(0);
    setAnswers({});
    setConsent(false);
    setSubmitResult(null);
    setStage("flow");

    const firstStep = t.flows[id][0];
    if (id === "overseas_job") {
      pushBotMessage(`${t.disclaimerOverseasJob}\n\n${firstStep.prompt}`);
    } else if (id === "overseas_education") {
      pushBotMessage(`${t.disclaimerOverseasEdu}\n\n${firstStep.prompt}`);
    } else {
      pushBotMessage(firstStep.prompt);
    }
  };

  const currentFlowSteps = activeFlow ? t.flows[activeFlow] : [];
  const currentStep = currentFlowSteps[stepIndex];

  const handleAnswerSubmit = (rawValue: string) => {
    if (!activeFlow || !currentStep) return;
    const cleaned = sanitizeText(rawValue);

    if (!cleaned && !currentStep.optional) {
      setInputError(t.errors.required);
      return;
    }

    if (cleaned && currentStep.type === "phone") {
      if (!/^[+\d\s()-]{7,20}$/.test(cleaned)) {
        setInputError(t.errors.phone);
        return;
      }
    }

    if (cleaned && currentStep.type === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
        setInputError(t.errors.email);
        return;
      }
    }

    setInputError(null);
    setInputValue("");

    const displayVal = cleaned || "—";
    pushUserMessage(displayVal);
    setAnswers((prev) => ({ ...prev, [currentStep.key]: cleaned }));

    if (stepIndex + 1 < currentFlowSteps.length) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      pushBotMessage(currentFlowSteps[nextIdx].prompt);
    } else {
      setStage("summary");
    }
  };

  const handleStepBack = () => {
    if (stage === "summary" && activeFlow) {
      setStage("flow");
      setStepIndex(currentFlowSteps.length - 1);
      return;
    }
    if (stage === "flow" && stepIndex > 0) {
      const prevIdx = stepIndex - 1;
      setStepIndex(prevIdx);
      setInputError(null);
      pushBotMessage(currentFlowSteps[prevIdx].prompt);
      return;
    }
    setStage("menu");
    setActiveFlow(null);
  };

  const buildSummaryText = () => {
    if (!activeFlow) return "";
    return currentFlowSteps
      .map((step) => `${step.label}: ${answers[step.key] || "—"}`)
      .join("\n");
  };

  const handleConfirmSubmit = async () => {
    if (!activeFlow || !consent || submitting) return;
    setSubmitting(true);

    const enquiryTypeMap: Record<FlowId, string> = {
      job_seeker: "candidate_counselling",
      employer: "employer_hiring",
      career_guidance: "candidate_counselling",
      overseas_job: "overseas_job",
      overseas_education: "overseas_education",
    };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          enquiryType: enquiryTypeMap[activeFlow],
          fullName: answers.fullName || answers.companyName || "Website Visitor",
          phone: answers.phone || "",
          email: answers.email || "",
          city: answers.location || "Nagpur",
          targetCountry: answers.country || undefined,
          message: `[${locale.toUpperCase()} • ${activeFlow}]\n${buildSummaryText()}`,
          consentGiven: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSubmitResult({
          ok: false,
          persisted: false,
          message: t.submitFailed,
        });
      } else {
        setSubmitResult({
          ok: true,
          persisted: Boolean(data.persisted),
          message: data.persisted ? t.submittedPersisted : t.submittedPreparedOnly,
        });
        setStage("submitted");
      }
    } catch {
      setSubmitResult({
        ok: false,
        persisted: false,
        message: t.submitFailed,
      });
    } finally {
      clearTimeout(timer);
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  if (!entranceReady) {
    return null;
  }

  return (
    <div className="fixed right-3 bottom-3 z-45 flex flex-col items-end sm:right-6 sm:bottom-5">
      {/* Greeting beside / above the transparent floating bot character */}
      {(!isOpen || isMinimized) && (
        <div className="flex items-end gap-2">
          <AnimatePresence>
            {showGreeting && !isMinimized && (
              <motion.div
                initial={{ opacity: 0, x: 8, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 6, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="mb-8 flex items-center gap-2 rounded-2xl rounded-br-xs border border-[#CFC9BC] bg-[#FAF9F6]/92 px-3.5 py-2 text-xs font-medium text-[#141413] shadow-[0_8px_24px_-10px_rgba(20,20,19,0.2)] backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={openChat}
                  className="text-left hover:text-[#C84B31]"
                >
                  {t.greeting}
                </button>
                <button
                  type="button"
                  onClick={dismissGreeting}
                  aria-label="Dismiss greeting"
                  className="text-[#5C5A55] hover:text-[#141413]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={openChat}
            aria-label="Open chat assistant"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              reducedMotion
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1, y: [0, -6, 0] }
            }
            transition={
              reducedMotion
                ? { duration: 0.3 }
                : {
                    opacity: { duration: 0.4 },
                    scale: { duration: 0.4 },
                    y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            className="cursor-pointer border-0 bg-transparent p-0 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C84B31]"
          >
            <TransparentBotCharacter className="h-24 w-24 sm:h-28 sm:w-28" />
          </motion.button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && !isMinimized && (
        <section
          aria-label="Consultancy Chat Window"
          className="glass-light flex max-h-[min(590px,calc(100dvh-2.5rem))] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl shadow-[0_24px_60px_-15px_rgba(20,20,19,0.28)] sm:w-[390px]"
        >
          <header className="flex items-center justify-between bg-[#141413] px-4 py-2 text-[#F5F3EE]">
            <div className="flex items-center gap-2.5">
              <TransparentBotCharacter className="h-11 w-11 shrink-0" />
              <p className="flex items-center gap-1.5 text-xs text-[#CFC9BC]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t.statusOnline} • {t.languageName}
              </p>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setStage("lang_select")}
                aria-label="Change language"
                title={t.changeLanguage}
                className="rounded-md p-1.5 text-[#CFC9BC] hover:bg-white/10 hover:text-white"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleRestart}
                aria-label="Restart conversation"
                title={t.restart}
                className="rounded-md p-1.5 text-[#CFC9BC] hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsMinimized(true)}
                aria-label="Minimize chat"
                className="rounded-md p-1.5 text-[#CFC9BC] hover:bg-white/10 hover:text-white"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="rounded-md p-1.5 text-[#CFC9BC] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {stage === "flow" && currentFlowSteps.length > 0 && (
            <div className="border-b border-[#CFC9BC]/60 bg-[#FAF9F6] px-4 py-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#5C5A55]">
                <span>
                  {stepIndex + 1} / {currentFlowSteps.length}
                </span>
                <button
                  type="button"
                  onClick={handleStepBack}
                  className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-[#C84B31] hover:underline"
                >
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  {t.back}
                </button>
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-[#E7E3DA]">
                <div
                  className="h-full bg-[#C84B31] transition-all duration-300"
                  style={{
                    width: `${((stepIndex + 1) / currentFlowSteps.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          )}

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5F3EE]/85 p-4 text-sm">
            {stage === "lang_select" && (
              <div className="space-y-3 py-4">
                <p className="text-center font-serif text-lg text-[#141413]">
                  Choose your preferred language
                </p>
                <p className="text-center text-xs text-[#5C5A55]">
                  अपनी भाषा चुनें • तुमची भाषा निवडा
                </p>
                <div className="grid gap-2.5 pt-2">
                  {(["en", "hi", "mr"] as ChatLocale[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleSelectLanguage(code)}
                      className="rounded-xl border border-[#CFC9BC] bg-[#FAF9F6] px-4 py-3 text-left font-medium text-[#141413] transition-colors hover:border-[#C84B31] hover:bg-white"
                    >
                      {CHAT_LOCALES[code].languageName}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {stage !== "lang_select" &&
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.sender === "user"
                        ? "rounded-br-xs bg-[#141413] text-[#F5F3EE]"
                        : "rounded-bl-xs border border-[#CFC9BC]/80 bg-[#FAF9F6] text-[#141413]"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#CFC9BC]/80 bg-[#FAF9F6] px-3.5 py-2 text-xs text-[#5C5A55]">
                  •••
                </div>
              </div>
            )}

            {stage === "menu" && (
              <div className="flex flex-col gap-2 pt-1">
                {t.menuOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleMenuPick(opt.id, opt.label)}
                    className="rounded-xl border border-[#CFC9BC] bg-[#FAF9F6] px-3.5 py-2.5 text-left text-xs font-medium text-[#141413] transition-colors hover:border-[#C84B31] hover:bg-white"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {stage === "info" && (
              <div className="space-y-2.5">
                {t.infoTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="rounded-xl border border-[#CFC9BC] bg-[#FAF9F6] p-3 text-xs"
                  >
                    <p className="font-semibold text-[#141413]">{topic.title}</p>
                    <p className="mt-1 leading-relaxed text-[#5C5A55]">{topic.body}</p>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setStage("menu")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C84B31] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.back}
                </button>
              </div>
            )}

            {stage === "talk_team" && (
              <div className="space-y-3 rounded-xl border border-[#CFC9BC] bg-[#FAF9F6] p-4 text-xs">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#141413]">{BUSINESS_INFO.name}</p>
                    <p className="mt-0.5 text-[#5C5A55]">
                      {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.line2},{" "}
                      {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state}
                    </p>
                  </div>
                </div>
                {BUSINESS_INFO.contact.phone && (
                  <p>
                    Phone:{" "}
                    <a
                      href={`tel:${BUSINESS_INFO.contact.phone}`}
                      className="font-semibold text-[#C84B31] underline"
                    >
                      {BUSINESS_INFO.contact.phone}
                    </a>
                  </p>
                )}
                {BUSINESS_INFO.contact.email && (
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${BUSINESS_INFO.contact.email}`}
                      className="font-semibold text-[#C84B31] underline"
                    >
                      {BUSINESS_INFO.contact.email}
                    </a>
                  </p>
                )}
                <p className="text-[11px] text-[#5C5A55]">{BUSINESS_INFO.verificationNote}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setStage("menu")}
                    className="rounded-md border border-[#CFC9BC] px-3 py-1.5 text-xs font-medium text-[#141413]"
                  >
                    {t.back}
                  </button>
                </div>
              </div>
            )}

            {stage === "flow" && currentStep?.options && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {currentStep.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswerSubmit(opt)}
                    className="rounded-full border border-[#C84B31]/50 bg-white px-3 py-1.5 text-xs font-medium text-[#141413] hover:bg-[#C84B31] hover:text-white"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {stage === "summary" && activeFlow && (
              <div className="space-y-3 rounded-xl border border-[#CFC9BC] bg-[#FAF9F6] p-4 text-xs">
                <p className="font-semibold text-[#141413]">{t.summaryTitle}</p>
                <dl className="space-y-1.5 border-y border-[#CFC9BC]/70 py-2.5">
                  {currentFlowSteps.map((step) => (
                    <div key={step.key} className="flex justify-between gap-2">
                      <dt className="text-[#5C5A55]">{step.label}:</dt>
                      <dd className="text-right font-medium text-[#141413]">
                        {answers[step.key] || "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="text-[11px] leading-relaxed text-[#5C5A55]">
                  {t.privacyNotice}
                </p>
                <label className="flex items-start gap-2 text-[11px] text-[#141413]">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5"
                  />
                  {t.consentLabel}
                </label>

                {submitResult && !submitResult.ok && (
                  <p className="flex items-center gap-1.5 text-xs text-[#C84B31]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {submitResult.message}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={!consent || submitting}
                    onClick={handleConfirmSubmit}
                    className="flex-1 rounded-lg bg-[#C84B31] px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                  >
                    {submitting ? "..." : t.confirmSubmit}
                  </button>
                  <button
                    type="button"
                    onClick={handleStepBack}
                    className="rounded-lg border border-[#CFC9BC] bg-white px-3 py-2 text-xs font-medium text-[#141413]"
                  >
                    {t.editAnswers}
                  </button>
                </div>
              </div>
            )}

            {stage === "submitted" && submitResult && (
              <div className="space-y-3 rounded-xl border border-[#CFC9BC] bg-[#FAF9F6] p-4 text-xs">
                <div className="flex items-start gap-2 font-semibold text-[#141413]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" aria-hidden="true" />
                  <span>{submitResult.message}</span>
                </div>
                {!submitResult.persisted && (
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC9BC] bg-white px-3 py-1.5 text-xs font-medium text-[#141413]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copied ? "Copied" : "Copy Summary"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRestart}
                  className="block text-xs font-semibold text-[#C84B31] hover:underline"
                >
                  {t.restart}
                </button>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {stage === "flow" && currentStep && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAnswerSubmit(inputValue);
              }}
              className="border-t border-[#CFC9BC]/80 bg-[#FAF9F6] p-3"
            >
              {inputError && (
                <p className="mb-1.5 text-[11px] font-medium text-[#C84B31]">
                  {inputError}
                </p>
              )}
              <div className="flex items-center gap-2">
                <input
                  type={
                    currentStep.type === "phone"
                      ? "tel"
                      : currentStep.type === "email"
                      ? "email"
                      : "text"
                  }
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  placeholder={t.inputPlaceholder}
                  aria-label={currentStep.prompt}
                  className="glass-input flex-1 rounded-lg px-3 py-2 text-xs text-[#141413]"
                />
                {currentStep.optional && (
                  <button
                    type="button"
                    onClick={() => handleAnswerSubmit("")}
                    className="rounded-lg border border-[#CFC9BC] bg-white px-2.5 py-2 text-[11px] font-medium text-[#5C5A55] hover:text-[#141413]"
                  >
                    {t.skipOptional}
                  </button>
                )}
                <button
                  type="submit"
                  aria-label={t.send}
                  className="rounded-lg bg-[#141413] p-2 text-[#F5F3EE] hover:bg-[#C84B31]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </section>
      )}
    </div>
  );
}
