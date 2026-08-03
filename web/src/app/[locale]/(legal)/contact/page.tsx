import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/contact-form";
import "../../(landing)/landing.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landing.contact" });
  return {
    title: t("title") + " — Renkify",
    description: t("subtitle"),
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landing.contact" });

  return (
    <div>
      <div className="lp-head">
        <span className="lp-pill lp-pill--pink">{t("title")}</span>
        <h1 className="lp-baloo lp-section-title">{t("title")}</h1>
        <p className="lp-section-sub">{t("subtitle")}</p>
      </div>
      <div className="lp-contact-card">
        <ContactForm />
      </div>
    </div>
  );
}
