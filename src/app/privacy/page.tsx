import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Mokaliki collects, uses and protects personal data under the Nigeria Data Protection Act.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={legal.privacy} />;
}
