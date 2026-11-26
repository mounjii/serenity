import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { pageMetadata } from "@/i18n/seo";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return pageMetadata(locale, "/privacy", t.meta.privacyTitle, t.meta.privacyDescription);
}

const LAST_UPDATED = new Date("2026-11-26T12:00:00.000Z");

export default function PrivacyPage() {
  return <LegalDocument pick={(t) => t.privacy} lastUpdated={LAST_UPDATED} />;
}
