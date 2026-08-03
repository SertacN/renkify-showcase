"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "../../../i18n/navigation";
import { BrandLogo } from "./landing-bits";

export function LandingFooter() {
  const t = useTranslations("landing");
  const pathname = usePathname();
  const year = new Date().getFullYear();

  return (
    <footer className="lp-footer">
      <div className="lp-footer-top">
        <div className="lp-footer-brand">
          <a href="#top" className="lp-footer-brand-link">
            <BrandLogo sm />
            <span className="lp-baloo lp-brand-name lp-brand-name--sm">
              Renkify
            </span>
          </a>
          <p className="lp-footer-tag">{t("footer.tagline")}</p>
          <div className="lp-socials">
            <a href="#top" className="lp-social lp-social--pink" aria-label="Instagram">
              in
            </a>
            <a href="#top" className="lp-social lp-social--purple" aria-label="TikTok">
              tt
            </a>
            <a href="#top" className="lp-social lp-social--green" aria-label="X">
              X
            </a>
          </div>
        </div>

        <div className="lp-footer-col">
          <div className="lp-baloo lp-footer-col-title">
            {t("footer.productTitle")}
          </div>
          <div className="lp-footer-links">
            <a href="#how" className="lp-footer-link">
              {t("nav.how")}
            </a>
            <a href="#features" className="lp-footer-link">
              {t("nav.features")}
            </a>
            <a href="#gallery" className="lp-footer-link">
              {t("nav.gallery")}
            </a>
            <a href="#download" className="lp-footer-link">
              {t("footer.download")}
            </a>
          </div>
        </div>

        <div className="lp-footer-col">
          <div className="lp-baloo lp-footer-col-title">
            {t("footer.linksTitle")}
          </div>
          <div className="lp-footer-links">
            <a href="#contact" className="lp-footer-link">
              {t("footer.contact")}
            </a>
            <a href="mailto:legal@renkify.net" className="lp-footer-link">
              {t("footer.email")}
            </a>
          </div>
        </div>

        <div className="lp-footer-col">
          <div className="lp-baloo lp-footer-col-title">
            {t("footer.legalTitle")}
          </div>
          <div className="lp-footer-links">
            <Link href="/privacy" className="lp-footer-link">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="lp-footer-link">
              {t("terms")}
            </Link>
            <Link href="/kvkk" className="lp-footer-link">
              {t("kvkk")}
            </Link>
            <Link href="/cookies" className="lp-footer-link">
              {t("cookies")}
            </Link>
          </div>
        </div>
      </div>

      <div className="lp-footer-bottom">
        <span className="lp-copyright">{t("footer.copyright", { year })}</span>
        <span className="lp-lang">
          🌐
          <Link
            href={pathname}
            locale="tr"
            className="lp-lang-link"
          >
            TR
          </Link>
          <Link
            href={pathname}
            locale="en"
            className="lp-lang-link"
          >
            EN
          </Link>
        </span>
      </div>
    </footer>
  );
}
