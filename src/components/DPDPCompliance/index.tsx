"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Lock, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";

const ACCENT = "#8B1D3B";
const SERIF = { fontFamily: "var(--font-playfair, Georgia), Georgia, 'Times New Roman', serif" };

const OFFICIAL_ACT_URL = "https://www.meity.gov.in/data-protection-framework";
const BOOKING_URL = "/fathom-crm";

/* ---------------------------------- Content ---------------------------------- */

const heroTags = ["Legal Assessment", "Documentation", "Implementation Support"];

const services = [
  {
    no: "01",
    title: "Compliance Assessment",
    text: "Review existing practices and identify compliance gaps.",
  },
  {
    no: "02",
    title: "Legal Documentation",
    text: "Prepare and review policies, notices, agreements and SOPs.",
  },
  {
    no: "03",
    title: "Privacy Framework",
    text: "Establish internal data protection and governance processes.",
  },
  {
    no: "04",
    title: "Implementation Support",
    text: "Guide your organisation in adopting the recommended measures.",
  },
];

const receivables = [
  "Complimentary business-wide data assessment and DPDP gap analysis report.",
  "Review of existing privacy practices and documentation.",
  "Tailored data protection policies and privacy notices.",
  "Relevant contractual clauses and vendor documentation.",
  "Internal compliance SOPs.",
  "Recommendations for implementing the compliance framework.",
];

const processSteps = [
  {
    no: "01",
    title: "Understand",
    text: "Understand your business and data processing activities.",
  },
  {
    no: "02",
    title: "Assess",
    text: "Identify applicable requirements and compliance gaps.",
  },
  {
    no: "03",
    title: "Prepare",
    text: "Develop the required legal documentation and processes.",
  },
  {
    no: "04",
    title: "Implement",
    text: "Assist with adopting the recommended compliance measures.",
  },
];

const included = [
  "Legal compliance assessment and recommendations",
  "Drafting and review of legal documentation",
  "Internal policies and SOPs",
  "Implementation guidance",
];

const separateScope = [
  "Software development or technical system integration",
  "Cybersecurity testing",
  "Consent-management platform deployment",
  "Ongoing compliance monitoring",
];

/* ------------------------------- Small helpers ------------------------------- */

const Eyebrow = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p
    className="text-[11px] font-bold tracking-[0.16em] uppercase mb-2"
    style={{ color: light ? "#FFFFFF" : ACCENT }}
  >
    {children}
  </p>
);

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl sm:text-4xl leading-tight text-gray-900" style={SERIF}>
    {children}
  </h2>
);

const SectionHeader = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-end mb-8">
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <SectionHeading>{title}</SectionHeading>
    </div>
    <p className="text-sm text-gray-600 leading-relaxed md:max-w-md md:justify-self-end">
      {description}
    </p>
  </div>
);

const NumberedCard = ({ no, title, text }: { no: string; title: string; text: string }) => (
  <div className="bg-white border border-gray-200 rounded-md p-5 h-full hover:shadow-md hover:border-gray-300 transition-all duration-200">
    <span className="block text-sm font-semibold text-gray-500 mb-2">{no}</span>
    <h3 className="text-base font-semibold text-gray-900 mb-1.5">{title}</h3>
    <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
  </div>
);

const Divider = () => <hr className="border-0 h-px bg-gray-200" />;

/* Decorative illustration: browser window with a shield + lock */
const ComplianceIllustration = () => (
  <div className="relative w-full max-w-[380px] aspect-square mx-auto rounded-[28px] bg-[#F3ECEA] shadow-sm">
    <div className="absolute top-8 right-6 w-14 h-14 rounded-full bg-[#E7D6D4]" />
    <div className="absolute bottom-14 left-6 w-9 h-9 rounded-full bg-[#E7D6D4]" />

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

    <svg
      viewBox="0 0 120 140"
      className="absolute left-1/2 top-[33%] -translate-x-1/2 w-[30%] drop-shadow-lg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dpdpComplianceShield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A3274A" />
          <stop offset="100%" stopColor="#6E1530" />
        </linearGradient>
      </defs>
      <path
        d="M60 4 L112 22 V64 C112 98 90 122 60 136 C30 122 8 98 8 64 V22 Z"
        fill="url(#dpdpComplianceShield)"
      />
    </svg>
    <div className="absolute left-1/2 top-[44%] -translate-x-1/2 w-[13%] aspect-square bg-white rounded-md flex items-center justify-center">
      <Lock className="w-1/2 h-1/2" style={{ color: ACCENT }} strokeWidth={2.5} />
    </div>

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

    <div className="absolute bottom-[4%] left-[2%] bg-white rounded-md shadow-sm px-3.5 py-2 text-xs text-gray-600">
      <span className="font-bold mr-1.5" style={{ color: ACCENT }}>
        DPDP
      </span>
      practical compliance support
    </div>
  </div>
);

/* ----------------------------------- Page ----------------------------------- */

const DPDPCompliance = () => {
  return (
    <div className="min-h-screen bg-[#FBF9F8]">
      <Navbar page="services" />

      <main className="pt-28 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-8 lg:mb-10">
              <Link href="/" className="hover:text-gray-800">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-gray-800">Services</Link>
              <span>/</span>
              <span className="text-gray-800 font-medium">DPDP Compliance</span>
            </nav>

            {/* ---------------- Section 1: Hero ---------------- */}
            <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-center pb-12 sm:pb-16">
              <div className="order-2 lg:order-1">
                <ComplianceIllustration />
              </div>

              <div className="order-1 lg:order-2">
                <Eyebrow>Data Privacy · India</Eyebrow>
                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-gray-900 mb-5"
                  style={SERIF}
                >
                  DPDP Compliance,
                  <br />
                  <span style={{ color: ACCENT }}>Simplified.</span>
                </h1>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 max-w-xl">
                  Get your organisation ready for India&apos;s Digital Personal Data Protection
                  Act. Start with a free data assessment across your business ecosystem and a gap
                  analysis report. We help you prepare the legal documentation and internal
                  processes needed for compliance.
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {heroTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-gray-700 bg-white border border-gray-200 rounded-full px-3.5 py-1.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={BOOKING_URL}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-white text-xs sm:text-sm font-bold uppercase tracking-wide shadow-sm hover:opacity-90 transition-opacity group"
                  style={{ backgroundColor: ACCENT }}
                >
                  Request a DPDP Assessment
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </section>

            <Divider />

            {/* ---------------- Section 2: What we offer ---------------- */}
            <section className="py-12 sm:py-16">
              <SectionHeader
                eyebrow="Section 2 · What we offer"
                title="Our DPDP Compliance Services"
                description="Practical legal support to assess your current position, prepare the right documentation and help your team put the framework into practice."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {services.map((item) => (
                  <NumberedCard key={item.no} {...item} />
                ))}
              </div>
            </section>

            <Divider />

            {/* ---------------- Section 3: What you receive ---------------- */}
            <section className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-8 lg:gap-12">
              <div>
                <Eyebrow>Section 3 · What you receive</Eyebrow>
                <SectionHeading>What Can You Expect From Us?</SectionHeading>
              </div>

              <div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-6">
                  {receivables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: ACCENT }} strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div
                  className="bg-white border border-gray-200 border-l-4 rounded-md px-4 py-3 text-sm text-gray-600"
                  style={{ borderLeftColor: ACCENT }}
                >
                  Final deliverables depend on your organisation&apos;s business activities and the
                  agreed scope of engagement.
                </div>
              </div>
            </section>

            <Divider />

            {/* ---------------- Section 4: Engagement process ---------------- */}
            <section className="py-12 sm:py-16">
              <SectionHeader
                eyebrow="Section 4 · Engagement process"
                title="How We Work"
                description="A straightforward sequence from understanding your operations to supporting implementation."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {processSteps.map((item) => (
                  <NumberedCard key={item.no} {...item} />
                ))}
              </div>
            </section>

            <Divider />

            {/* ---------------- Engagement scope ---------------- */}
            <section className="py-12 sm:py-16">
              <SectionHeader
                eyebrow="Engagement scope"
                title="What to Expect"
                description="Legal, policy and implementation guidance, with technical work defined separately where needed."
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-gray-200 rounded-md p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-gray-900 mb-4">
                    Included in the engagement
                  </h3>
                  <ul className="space-y-2.5">
                    {included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: ACCENT }} strokeWidth={2.5} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border border-gray-200 rounded-md p-5 sm:p-6">
                  <h3 className="text-base font-semibold text-gray-900 mb-4">
                    Subject to a separate scope
                  </h3>
                  <ul className="space-y-2.5">
                    {separateScope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <span className="mt-[9px] w-2 h-px bg-gray-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ---------------- Section 5: CTA band ---------------- */}
            <section
              className="rounded-lg px-6 sm:px-10 py-10 sm:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              style={{ backgroundColor: ACCENT }}
            >
              <div className="max-w-2xl">
                <Eyebrow light>Section 5 · Next step</Eyebrow>
                <h2 className="text-3xl sm:text-4xl leading-tight text-white mb-3" style={SERIF}>
                  Is Your Business Ready for DPDP Compliance?
                </h2>
                <p className="text-sm text-white/85">
                  Let us help you understand your compliance requirements and take the next steps.
                </p>
              </div>
              <Link
                href={BOOKING_URL}
                className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-3 rounded-md bg-white text-xs sm:text-sm font-bold uppercase tracking-wide text-gray-900 hover:bg-gray-100 transition-colors whitespace-nowrap group"
              >
                Book a DPDP Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </section>

            {/* ---------------- Disclaimer ---------------- */}
            <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <p className="text-xs text-gray-500 leading-relaxed max-w-3xl">
                This page is for general information and does not constitute legal advice. By
                accessing it, you confirm that you are seeking information on your own initiative;
                no communication or solicitation has been made by Fathom Legal. The application of
                the Act depends on the facts and applicable provisions.
              </p>
              <a
                href={OFFICIAL_ACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-700 underline underline-offset-4 hover:text-gray-900 whitespace-nowrap"
              >
                Official Act &amp; Rules
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DPDPCompliance;
