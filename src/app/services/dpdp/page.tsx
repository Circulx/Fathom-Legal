import type { Metadata } from "next";
import DPDP from "@/components/DPDP";

export const metadata: Metadata = {
  title: "DPDP Act Compliance | Fathom Legal",
  description:
    "Practical Digital Personal Data Protection (DPDP) Act readiness support: data mapping, notices and consent, vendor safeguards, and response processes.",
  alternates: {
    canonical: "/services/dpdp",
  },
};

export default function DPDPPage() {
  return <DPDP />;
}
