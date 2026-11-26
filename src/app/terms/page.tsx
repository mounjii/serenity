import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { pageMetadata } from "@/i18n/seo";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMetadata(locale, "/terms", t.meta.termsTitle, t.meta.termsDescription);
}

const LAST_UPDATED = new Date("2026-11-26T12:00:00.000Z");

export default function TermsPage() {
  return <LegalDocument pick={(t) => t.terms} lastUpdated={LAST_UPDATED} />;
}
