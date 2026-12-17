import type { Metadata } from "next";
import DPDPCompliance from "@/components/DPDPCompliance";

export const metadata: Metadata = {
  title: "DPDP Compliance Services | Fathom Legal",
  description:
    "DPDP Act compliance, simplified: free data assessment and gap analysis, legal documentation, privacy framework and implementation support from Fathom Legal.",
  alternates: {
    canonical: "/services/dpdp-compliance",
  },
};

export default function DPDPCompliancePage() {
  return <DPDPCompliance />;
}
