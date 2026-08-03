"use client";

import { useTranslations } from "next-intl";
import { ContactForm } from "@/components/contact-form";

export const ContactSection = () => {
  const t = useTranslations("landing.contact");

  return (
    <section id="contact" className="lp-contact">
      <div className="lp-reveal lp-head">
        <span className="lp-pill lp-pill--pink">{t("title")}</span>
        <h2 className="lp-baloo lp-section-title">{t("title")}</h2>
        <p className="lp-section-sub">{t("subtitle")}</p>
      </div>

      <div className="lp-reveal lp-contact-card">
        <ContactForm />
      </div>
    </section>
  );
};
