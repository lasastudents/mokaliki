import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { legal } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing the use of the Mokaliki website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage title="Terms of Use" sections={legal.terms} />;
}
