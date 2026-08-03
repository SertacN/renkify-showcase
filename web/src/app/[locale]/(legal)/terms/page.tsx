import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { legalContent, type LegalLocale } from "@/components/legal/legal-content";

function pick(locale: string): LegalLocale {
  return locale === "en" ? "en" : "tr";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: legalContent.terms[pick(locale)].title + " — Renkify" };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <LegalPage doc={legalContent.terms[pick(locale)]} />;
}
