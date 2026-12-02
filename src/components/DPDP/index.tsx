"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Lock, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";

const ACCENT = "#8B1D3B";
const SERIF = { fontFamily: "var(--font-playfair, Georgia), Georgia, 'Times New Roman', serif" };

const OFFICIAL_ACT_URL = "https://www.meity.gov.in/data-protection-framework";

const readinessSteps = [
  {
    no: "01",
    title: "Map personal data",
    text: "What you collect, why, and where it goes.",
  },
  {
    no: "02",
    title: "Review notices & consent",
    text: "Match user-facing language to actual purposes.",
  },
  {
    no: "03",
    title: "Check vendors & safeguards",
    text: "Review processor terms, access, and security steps.",
  },
  {
    no: "04",
    title: "Prepare response processes",
    text: "Rights requests, retention, deletion, and incidents.",
  },
];

const deliverables = [
  "Internal policies",
  "Website privacy policy and terms and conditions",
  "Information security policy",
  "Consent form",
  "Declaration form",
  "Emergency consent and declaration form",
];

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-3">
    <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-gray-600 whitespace-nowrap">
      {children}
    </span>
    <span className="h-px flex-1 bg-gray-200" />
  </div>
);

/* Decorative illustration: browser window with a shield + lock */
const DPDPIllustration = () => (
  <div className="relative w-full max-w-[400px] aspect-square mx-auto rounded-[28px] bg-[#F3ECEA] shadow-sm">
    {/* soft circles */}
    <div className="absolute top-8 right-6 w-14 h-14 rounded-full bg-[#E7D6D4]" />
    <div className="absolute bottom-14 left-6 w-9 h-9 rounded-full bg-[#E7D6D4]" />

    {/* browser window */}
    <div className="absolute left-[10%] right-[10%] top-[20%] bottom-[18%] bg-white rounded-xl shadow-md overflow-hidden">
      <div className="h-8 bg-[#1F2430] flex items-center px-4 gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#E26D6D]" />
        <span className="w-2 h-2 rounded-full bg-[#E5B35A]" />
        <span className="w-2 h-2 rounded-full bg-[#9AA3AF]" />
        <span className="ml-4 h-2 w-1/2 rounded-full bg-[#3A4150]" />
      </div>
      <div className="p-4 space-y-2">
        <div className="h-2 w-1/2 rounded-full bg-gray-200" />
        <div className="h-2 w-2/3 rounded-full bg-gray-100" />
        <div className="h-2 w-1/2 rounded-full bg-gray-100" />
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="rounded-lg bg-[#F6F1F0] p-3 space-y-2">
            <div className="h-1.5 w-1/3 rounded-full bg-gray-300" />
            <div className="h-1.5 w-3/4 rounded-full bg-[#1F2430]" />
            <div className="h-1.5 w-1/2 rounded-full bg-gray-200" />
          </div>
          <div className="rounded-lg bg-[#F6F1F0] p-3 space-y-2">
            <div className="h-1.5 w-1/3 rounded-full bg-gray-300" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#1F2430]" />
            <div className="h-1.5 w-1/2 rounded-full bg-gray-200" />
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-gray-100 bg-[#FBF8F7] p-3 mt-1">
          <span className="w-5 h-5 rounded-full bg-[#F3E1E3] flex items-center justify-center">
            <Check className="w-3 h-3" style={{ color: ACCENT }} />
          </span>
          <div className="flex-1 space-y-1.5">
            <div className="h-1.5 w-1/2 rounded-full bg-gray-300" />
            <div className="h-1.5 w-3/4 rounded-full bg-gray-200" />
          </div>
        </div>
      </div>
    </div>

    {/* shield */}
    <svg
      viewBox="0 0 120 140"
      className="absolute left-1/2 top-[33%] -translate-x-1/2 w-[30%] drop-shadow-lg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dpdpShield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A3274A" />
          <stop offset="100%" stopColor="#6E1530" />
        </linearGradient>
      </defs>
      <path
        d="M60 4 L112 22 V64 C112 98 90 122 60 136 C30 122 8 98 8 64 V22 Z"
        fill="url(#dpdpShield)"
      />
    </svg>
    <div className="absolute left-1/2 top-[44%] -translate-x-1/2 w-[13%] aspect-square bg-white rounded-md flex items-center justify-center">
      <Lock className="w-1/2 h-1/2" style={{ color: ACCENT }} strokeWidth={2.5} />
    </div>

    {/* floating check cards */}
    <div className="absolute top-[9%] left-[9%] -rotate-6 bg-white rounded-lg shadow-md px-3 py-2.5 flex items-center gap-2">
      <span className="w-4 h-4 rounded-full bg-[#F3E1E3] flex items-center justify-center">
        <Check className="w-2.5 h-2.5" style={{ color: ACCENT }} />
      </span>
      <div className="space-y-1">
        <div className="h-1.5 w-12 rounded-full bg-gray-300" />
        <div className="h-1.5 w-8 rounded-full bg-gray-200" />
      </div>
    </div>
    <div className="absolute bottom-[20%] right-[8%] rotate-6 bg-white rounded-lg shadow-md px-3 py-2.5 flex items-center gap-2">
      <span className="w-4 h-4 rounded-full bg-[#F3E1E3] flex items-center justify-center">
        <Check className="w-2.5 h-2.5" style={{ color: ACCENT }} />
      </span>
      <div className="space-y-1">
        <div className="h-1.5 w-10 rounded-full bg-gray-300" />
        <div className="h-1.5 w-6 rounded-full bg-gray-200" />
      </div>
    </div>

    {/* caption chip */}
    <div className="absolute bottom-[4%] left-[2%] bg-white rounded-md shadow-sm px-3.5 py-2 text-xs text-gray-600">
      <span className="font-bold mr-1.5" style={{ color: ACCENT }}>
        DPDP
      </span>
      practical compliance support
    </div>
  </div>
);

const DPDP = () => {
  return (
    <div className="min-h-screen bg-[#FBF9F8]">
      <Navbar page="services" />

      <main className="pt-28 pb-16 sm:pb-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-8 lg:mb-10">
            <Link href="/" className="hover:text-gray-800">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-gray-800">Services</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">DPDP</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-center max-w-7xl mx-auto">
            {/* Left: illustration */}
            <div className="order-2 lg:order-1">
              <DPDPIllustration />
            </div>

            {/* Right: content */}
            <div className="order-1 lg:order-2">
              <p
                className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase mb-4"
                style={{ color: ACCENT }}
              >
                Data Privacy · India
              </p>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-gray-900 mb-6"
                style={SERIF}
              >
                Make data protection part of{" "}
                <span style={{ color: ACCENT }}>how you work.</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 max-w-2xl">
                The Digital Personal Data Protection Act applies to digital personal data
                processed in India, and in some cases to processing outside India connected
                with offering goods or services to people in India. Fathom Legal can help your
                team understand its role and prepare workable policies and processes.
              </p>

              {/* Timeline notice */}
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 bg-white border border-gray-200 border-l-4 rounded-md px-4 sm:px-5 py-4 mb-7"
                style={{ borderLeftColor: ACCENT }}
              >
                <div className="text-2xl font-semibold whitespace-nowrap" style={{ ...SERIF, color: ACCENT }}>
                  13 May 2027
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Core provisions commence in phases.
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Some provisions take effect earlier, including on 13 November 2026. Check the
                    relevant provision and Rules for your business.
                  </p>
                </div>
              </div>

              {/* Readiness review */}
              <SectionLabel>A focused readiness review</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                {readinessSteps.map((step) => (
                  <div
                    key={step.no}
                    className="flex items-start gap-3 bg-white border border-gray-200 rounded-md p-3.5 hover:shadow-sm transition-shadow"
                  >
                    <span
                      className="flex-shrink-0 w-6 h-6 rounded-full bg-[#F7E8EB] text-[10px] font-bold flex items-center justify-center"
                      style={{ color: ACCENT }}
                    >
                      {step.no}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">{step.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Why choose */}
              <div
                className="bg-white border border-gray-200 border-l-4 rounded-md px-4 sm:px-5 py-4 mb-7"
                style={{ borderLeftColor: ACCENT }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[11px] font-bold tracking-[0.14em] uppercase"
                    style={{ color: ACCENT }}
                  >
                    Why choose Fathom Legal?
                  </span>
                  <span
                    className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F7E8EB]"
                    style={{ color: ACCENT }}
                  >
                    Free
                  </span>
                </div>
                <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-gray-600">
                  <li>
                    <strong className="text-gray-900">
                      Data assessment across your entire business ecosystem
                    </strong>
                    , including teams, systems, processes and third-party vendors.
                  </li>
                  <li>
                    <strong className="text-gray-900">Gap analysis report at no cost</strong>,
                    highlighting identified gaps and priority areas for your DPDP readiness.
                  </li>
                </ul>
              </div>

              {/* Deliverables */}
              <SectionLabel>What we will provide</SectionLabel>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 mb-6">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                    <span
                      className="mt-[7px] w-1 h-1 rounded-full flex-shrink-0"
                      style={{ backgroundColor: ACCENT }}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-xs sm:text-sm text-gray-500 mb-7">
                <strong className="text-gray-900">Helpful to have ready:</strong> your systems and
                vendor list, privacy notices, consent flows, retention and incident-response steps.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/fathom-crm"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity group"
                  style={{ backgroundColor: ACCENT }}
                >
                  Discuss DPDP readiness
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <a
                  href={OFFICIAL_ACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-700 underline underline-offset-4 hover:text-gray-900"
                >
                  Official Act &amp; Rules
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DPDP;
