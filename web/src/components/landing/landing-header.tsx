import { useTranslations } from "next-intl";
import { BrandLogo } from "./landing-bits";

export function LandingHeader() {
  const t = useTranslations("landing");

  return (
    <header className="lp-header">
      <div className="lp-header-inner">
        <a href="#top" className="lp-brand">
          <BrandLogo />
          <span className="lp-baloo lp-brand-name">Renkify</span>
        </a>
        <nav className="lp-nav">
          <a href="#how" className="lp-nav-link">
            {t("nav.how")}
          </a>
          <a href="#features" className="lp-nav-link">
            {t("nav.features")}
          </a>
          <a href="#gallery" className="lp-nav-link">
            {t("nav.gallery")}
          </a>
          <a href="#download" className="lp-baloo lp-nav-cta">
            {t("nav.download")}
          </a>
        </nav>
      </div>
    </header>
  );
}
