import { useTranslations } from "next-intl";
import { ContactSection } from "@/components/landing/contact-section";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import {
  AppleIcon,
  GooglePlayIcon,
} from "@/components/landing/landing-bits";
import "./landing.css";

export default function LandingPage() {
  const t = useTranslations("landing");

  const steps = [
    {
      icon: "📷",
      tone: "pink",
      num: "1",
      title: t("how.step1Title"),
      desc: t("how.step1Desc"),
    },
    {
      icon: "🎨",
      tone: "purple",
      num: "2",
      title: t("how.step2Title"),
      desc: t("how.step2Desc"),
    },
    {
      icon: "🥳",
      tone: "green",
      num: "3",
      title: t("how.step3Title"),
      desc: t("how.step3Desc"),
    },
  ] as const;

  const features = [
    { icon: "🔢", tone: "pink", title: t("features.f1Title"), desc: t("features.f1Desc") },
    { icon: "🔓", tone: "purple", title: t("features.f2Title"), desc: t("features.f2Desc") },
    { icon: "👯", tone: "green", title: t("features.f3Title"), desc: t("features.f3Desc") },
    { icon: "📤", tone: "orange", title: t("features.f4Title"), desc: t("features.f4Desc") },
    { icon: "🌍", tone: "blue", title: t("features.f5Title"), desc: t("features.f5Desc") },
    { icon: "✨", tone: "yellow", title: t("features.f6Title"), desc: t("features.f6Desc") },
  ] as const;

  return (
    <div className="lp">
      <LandingHeader />

      {/* ── Hero ── */}
      <section id="top" className="lp-hero">
        <div className="lp-blob lp-blob--a" aria-hidden />
        <div className="lp-blob lp-blob--b" aria-hidden />

        <div className="lp-hero-inner">
          <div className="lp-hero-text">
            <span className="lp-badge">
              <span className="lp-badge-emoji">🎨</span> {t("hero.badge")}
            </span>
            <h1 className="lp-baloo lp-hero-title">
              {t("hero.titlePre")}
              <span className="lp-underline">
                {t("hero.titleHighlight")}
                <svg
                  viewBox="0 0 220 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M3 9C45 3 110 2 217 6"
                    stroke="#FBCF57"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {t("hero.titlePost")}
            </h1>
            <p className="lp-hero-sub">{t("hero.subtitle")}</p>

            <div className="lp-cta-row">
              <a href="#download" className="lp-store lp-store--dark">
                <AppleIcon />
                <span className="lp-store-label">
                  <span className="lp-store-small">{t("storeLabel")}</span>
                  <span className="lp-baloo lp-store-name">{t("appStore")}</span>
                </span>
              </a>
              <a href="#download" className="lp-store lp-store--light">
                <GooglePlayIcon />
                <span className="lp-store-label">
                  <span className="lp-store-small">{t("storeLabel")}</span>
                  <span className="lp-baloo lp-store-name">
                    {t("googlePlay")}
                  </span>
                </span>
              </a>
            </div>

            <div className="lp-rating">
              <div className="lp-stars">★★★★★</div>
              <span className="lp-rating-text">
                <strong>{t("hero.ratingCount")}</strong> {t("hero.ratingText")}
              </span>
            </div>
          </div>

          {/* phone */}
          <div className="lp-hero-media">
            <div className="lp-phone-decor lp-pd-sparkle" aria-hidden>✨</div>
            <div className="lp-phone-decor lp-pd-star" aria-hidden>⭐</div>
            <div className="lp-phone-decor lp-pd-palette" aria-hidden>🎨</div>
            <div className="lp-phone-decor lp-pd-heart" aria-hidden>💚</div>

            <div className="lp-phone">
              <div className="lp-phone-frame">
                <div className="lp-phone-screen">
                  <div className="lp-phone-notch" />
                  <div className="lp-phone-bar">
                    <div className="lp-phone-brand">
                      <span className="lp-phone-logo" />
                      <span className="lp-baloo lp-phone-name">Renkify</span>
                    </div>
                    <span className="lp-phone-heart">♡</span>
                  </div>
                  <div className="lp-phone-canvas">
                    <svg
                      viewBox="0 0 276 360"
                      width="100%"
                      height="100%"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <rect x="0" y="0" width="276" height="360" fill="#FFE9F0" />
                      <rect x="0" y="236" width="276" height="124" fill="#EAD9F7" />
                      <circle cx="214" cy="64" r="40" fill="#FBCF57" stroke="#EEBE3F" strokeWidth="1.4" />
                      <g stroke="#E7D4C8" strokeWidth="1.4">
                        <circle cx="52" cy="74" r="16" fill="#fff" />
                        <circle cx="72" cy="64" r="20" fill="#fff" />
                        <circle cx="90" cy="74" r="16" fill="#fff" />
                        <rect x="50" y="74" width="44" height="14" rx="7" fill="#fff" stroke="none" />
                      </g>
                      <text x="71" y="76" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="13" fill="#B49FAC" textAnchor="middle">1</text>
                      <ellipse cx="64" cy="300" rx="178" ry="92" fill="#D9BFF2" stroke="#C8A8EC" strokeWidth="1.4" />
                      <ellipse cx="232" cy="324" rx="168" ry="100" fill="#fff" stroke="#E7D4C8" strokeWidth="1.4" />
                      <text x="236" y="304" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="14" fill="#B49FAC" textAnchor="middle">3</text>
                      <rect x="93" y="262" width="6" height="96" rx="3" fill="#4FC78E" stroke="#3FB67D" strokeWidth="1.2" />
                      <ellipse cx="70" cy="320" rx="20" ry="10" fill="#fff" stroke="#E7D4C8" strokeWidth="1.4" transform="rotate(-22 70 320)" />
                      <text x="68" y="322" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="12" fill="#B49FAC" textAnchor="middle">2</text>
                      <g transform="translate(96,250)" stroke="#F2A7C0" strokeWidth="1.4">
                        <ellipse cx="0" cy="-30" rx="16" ry="26" fill="#fff" stroke="#E7D4C8" transform="rotate(0)" />
                        <ellipse cx="0" cy="-30" rx="16" ry="26" fill="#FB7BA3" transform="rotate(72)" />
                        <ellipse cx="0" cy="-30" rx="16" ry="26" fill="#FB7BA3" transform="rotate(144)" />
                        <ellipse cx="0" cy="-30" rx="16" ry="26" fill="#FB7BA3" transform="rotate(216)" />
                        <ellipse cx="0" cy="-30" rx="16" ry="26" fill="#FB7BA3" transform="rotate(288)" />
                        <circle cx="0" cy="0" r="17" fill="#FBCF57" stroke="#EEBE3F" />
                      </g>
                      <text x="96" y="224" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="13" fill="#B49FAC" textAnchor="middle">5</text>
                    </svg>
                  </div>
                  <div className="lp-phone-foot">
                    <div className="lp-palette-row">
                      <span className="lp-swatch" style={{ background: "#9CC6E8" }}>1</span>
                      <span className="lp-swatch" style={{ background: "#4FC78E" }}>
                        2
                        <span className="lp-swatch-check" style={{ color: "#4FC78E", border: "1px solid #DBF4E7" }}>✓</span>
                      </span>
                      <span className="lp-swatch" style={{ background: "#C79BEC" }}>3</span>
                      <span className="lp-swatch" style={{ background: "#FBCF57" }}>
                        4
                        <span className="lp-swatch-check" style={{ color: "#E0A93F", border: "1px solid #FFF1C9" }}>✓</span>
                      </span>
                      <span className="lp-swatch lp-swatch--active">5</span>
                    </div>
                    <div className="lp-progress-label">
                      <strong>{t("hero.phoneTitle")}</strong>
                      <span>{t("hero.phoneProgress")}</span>
                    </div>
                    <div className="lp-progress-track">
                      <div className="lp-progress-fill" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Nasıl çalışır ── */}
      <section id="how" className="lp-section--alt">
        <div className="lp-container">
          <div className="lp-reveal lp-head">
            <span className="lp-pill lp-pill--green">{t("how.pill")}</span>
            <h2 className="lp-baloo lp-section-title">{t("how.title")}</h2>
            <p className="lp-section-sub">{t("how.subtitle")}</p>
          </div>
          <div className="lp-steps">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className={`lp-reveal lp-step${i === 1 ? " lp-d1" : i === 2 ? " lp-d2" : ""}`}
              >
                <div className={`lp-step-icon lp-step-icon--${s.tone}`}>
                  {s.icon}
                  <span className={`lp-baloo lp-step-num lp-step-num--${s.tone}`}>
                    {s.num}
                  </span>
                </div>
                <h3 className="lp-baloo lp-step-title">{s.title}</h3>
                <p className="lp-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Özellikler ── */}
      <section id="features" className="lp-section">
        <div className="lp-features-spark" aria-hidden>✨</div>
        <div className="lp-container">
          <div className="lp-reveal lp-head lp-head--mb56">
            <span className="lp-pill lp-pill--yellow">{t("features.pill")}</span>
            <h2 className="lp-baloo lp-section-title">{t("features.title")}</h2>
            <p className="lp-section-sub">{t("features.subtitle")}</p>
          </div>
          <div className="lp-features-grid">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`lp-reveal lp-feature lp-feature--${f.tone}${
                  i % 3 === 1 ? " lp-d1" : i % 3 === 2 ? " lp-d2" : ""
                }`}
              >
                <div className={`lp-feature-icon lp-feature-icon--${f.tone}`}>
                  {f.icon}
                </div>
                <h3 className="lp-baloo lp-feature-title">{f.title}</h3>
                <p className="lp-feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Galeri ── */}
      <section id="gallery" className="lp-gallery">
        <div className="lp-container">
          <div className="lp-reveal lp-head lp-head--wide">
            <span className="lp-pill lp-pill--pink">{t("gallery.pill")}</span>
            <h2 className="lp-baloo lp-section-title">{t("gallery.title")}</h2>
            <p className="lp-section-sub">{t("gallery.subtitle")}</p>
          </div>
          <div className="lp-gallery-grid">
            {/* Kart 1 — gün batımı */}
            <article className="lp-reveal lp-gcard lp-gcard--pink">
              <div className="lp-gcard-media">
                <svg viewBox="0 0 340 230" width="100%">
                  <defs>
                    <clipPath id="gA-l"><rect x="0" y="0" width="170" height="230" /></clipPath>
                    <clipPath id="gA-r"><rect x="170" y="0" width="170" height="230" /></clipPath>
                  </defs>
                  <g clipPath="url(#gA-l)">
                    <rect x="0" y="0" width="340" height="150" fill="#FFD0DF" />
                    <circle cx="248" cy="58" r="34" fill="#FBA85C" />
                    <polygon points="0,150 78,72 156,150" fill="#C79BEC" />
                    <polygon points="110,150 210,58 300,150" fill="#B98AE0" />
                    <rect x="0" y="150" width="340" height="80" fill="#6FD3A0" />
                  </g>
                  <g clipPath="url(#gA-r)" stroke="#D9C3B6" strokeWidth="1.6">
                    <rect x="0" y="0" width="340" height="150" fill="#fff" />
                    <circle cx="248" cy="58" r="34" fill="#fff" />
                    <polygon points="0,150 78,72 156,150" fill="#fff" />
                    <polygon points="110,150 210,58 300,150" fill="#fff" />
                    <rect x="0" y="150" width="340" height="80" fill="#fff" />
                  </g>
                  <text x="248" y="62" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">4</text>
                  <text x="300" y="40" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">1</text>
                  <text x="225" y="128" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">3</text>
                  <text x="255" y="195" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">2</text>
                  <line x1="170" y1="0" x2="170" y2="230" stroke="#fff" strokeWidth="4" strokeDasharray="8 8" />
                </svg>
                <span className="lp-tag lp-tag--photo">{t("gallery.photo")}</span>
                <span className="lp-tag lp-tag--template">{t("gallery.template")}</span>
                <span className="lp-wand">🪄</span>
              </div>
              <div className="lp-gcard-body">
                <h3 className="lp-baloo lp-gcard-title">{t("gallery.c1Title")}</h3>
                <p className="lp-gcard-meta">{t("gallery.c1Meta")}</p>
              </div>
            </article>

            {/* Kart 2 — yeşil tepeler */}
            <article className="lp-reveal lp-gcard lp-gcard--blue lp-d1">
              <div className="lp-gcard-media">
                <svg viewBox="0 0 340 230" width="100%">
                  <defs>
                    <clipPath id="gB-l"><rect x="0" y="0" width="170" height="230" /></clipPath>
                    <clipPath id="gB-r"><rect x="170" y="0" width="170" height="230" /></clipPath>
                  </defs>
                  <g clipPath="url(#gB-l)">
                    <rect x="0" y="0" width="340" height="150" fill="#BFE0F2" />
                    <circle cx="64" cy="52" r="30" fill="#FBCF57" />
                    <ellipse cx="120" cy="160" rx="150" ry="74" fill="#7FD8AA" />
                    <ellipse cx="280" cy="172" rx="150" ry="80" fill="#4FC78E" />
                  </g>
                  <g clipPath="url(#gB-r)" stroke="#D9C3B6" strokeWidth="1.6">
                    <rect x="0" y="0" width="340" height="150" fill="#fff" />
                    <circle cx="64" cy="52" r="30" fill="#fff" />
                    <ellipse cx="120" cy="160" rx="150" ry="74" fill="#fff" />
                    <ellipse cx="280" cy="172" rx="150" ry="80" fill="#fff" />
                  </g>
                  <text x="295" y="60" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">1</text>
                  <text x="208" y="120" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">2</text>
                  <text x="278" y="185" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">3</text>
                  <line x1="170" y1="0" x2="170" y2="230" stroke="#fff" strokeWidth="4" strokeDasharray="8 8" />
                </svg>
                <span className="lp-tag lp-tag--photo">{t("gallery.photo")}</span>
                <span className="lp-tag lp-tag--template">{t("gallery.template")}</span>
                <span className="lp-wand">🪄</span>
              </div>
              <div className="lp-gcard-body">
                <h3 className="lp-baloo lp-gcard-title">{t("gallery.c2Title")}</h3>
                <p className="lp-gcard-meta">{t("gallery.c2Meta")}</p>
              </div>
            </article>

            {/* Kart 3 — papatya */}
            <article className="lp-reveal lp-gcard lp-gcard--purple lp-d2">
              <div className="lp-gcard-media">
                <svg viewBox="0 0 340 230" width="100%">
                  <defs>
                    <clipPath id="gC-l"><rect x="0" y="0" width="170" height="230" /></clipPath>
                    <clipPath id="gC-r"><rect x="170" y="0" width="170" height="230" /></clipPath>
                  </defs>
                  <g clipPath="url(#gC-l)">
                    <rect x="0" y="0" width="340" height="230" fill="#EFE2FB" />
                    <rect x="167" y="120" width="6" height="90" fill="#4FC78E" />
                    <ellipse cx="135" cy="160" rx="26" ry="12" fill="#6FD3A0" transform="rotate(-20 135 160)" />
                    <g transform="translate(170,96)">
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#FB7BA3" transform="rotate(0)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#FB7BA3" transform="rotate(72)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#FB7BA3" transform="rotate(144)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#FB7BA3" transform="rotate(216)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#FB7BA3" transform="rotate(288)" />
                      <circle cx="0" cy="0" r="20" fill="#FBCF57" />
                    </g>
                  </g>
                  <g clipPath="url(#gC-r)" stroke="#D9C3B6" strokeWidth="1.6">
                    <rect x="0" y="0" width="340" height="230" fill="#fff" />
                    <rect x="167" y="120" width="6" height="90" fill="#fff" />
                    <ellipse cx="205" cy="160" rx="26" ry="12" fill="#fff" transform="rotate(20 205 160)" />
                    <g transform="translate(170,96)">
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#fff" transform="rotate(0)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#fff" transform="rotate(72)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#fff" transform="rotate(144)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#fff" transform="rotate(216)" />
                      <ellipse cx="0" cy="-34" rx="18" ry="30" fill="#fff" transform="rotate(288)" />
                      <circle cx="0" cy="0" r="20" fill="#fff" />
                    </g>
                  </g>
                  <text x="200" y="50" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="14" fill="#C9B2BF" textAnchor="middle">5</text>
                  <text x="172" y="102" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="14" fill="#C9B2BF" textAnchor="middle">4</text>
                  <text x="208" y="162" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="14" fill="#C9B2BF" textAnchor="middle">2</text>
                  <text x="300" y="60" fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill="#C9B2BF" textAnchor="middle">3</text>
                  <line x1="170" y1="0" x2="170" y2="230" stroke="#fff" strokeWidth="4" strokeDasharray="8 8" />
                </svg>
                <span className="lp-tag lp-tag--photo">{t("gallery.photo")}</span>
                <span className="lp-tag lp-tag--template">{t("gallery.template")}</span>
                <span className="lp-wand">🪄</span>
              </div>
              <div className="lp-gcard-body">
                <h3 className="lp-baloo lp-gcard-title">{t("gallery.c3Title")}</h3>
                <p className="lp-gcard-meta">{t("gallery.c3Meta")}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── İndir CTA ── */}
      <section id="download" className="lp-cta">
        <div className="lp-reveal lp-cta-box">
          <div className="lp-cta-decor lp-cd-1" aria-hidden>⭐</div>
          <div className="lp-cta-decor lp-cd-2" aria-hidden>🎨</div>
          <div className="lp-cta-decor lp-cd-3" aria-hidden />
          <div className="lp-cta-decor lp-cd-4" aria-hidden>✨</div>
          <span className="lp-cta-pill">{t("cta.pill")}</span>
          <h2 className="lp-baloo lp-cta-title">{t("cta.title")}</h2>
          <p className="lp-cta-sub">{t("cta.subtitle")}</p>
          <div className="lp-cta-row lp-cta-row--center">
            <a href="#top" className="lp-store lp-store--white">
              <AppleIcon fill="#4A3540" />
              <span className="lp-store-label">
                <span className="lp-store-small">{t("storeLabel")}</span>
                <span className="lp-baloo lp-store-name">{t("appStore")}</span>
              </span>
            </a>
            <a href="#top" className="lp-store lp-store--ghost">
              <GooglePlayIcon mono />
              <span className="lp-store-label">
                <span className="lp-store-small">{t("storeLabel")}</span>
                <span className="lp-baloo lp-store-name">{t("googlePlay")}</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── İletişim ── */}
      <ContactSection />

      {/* ── Footer ── */}
      <LandingFooter />

      <ScrollReveal />
    </div>
  );
}
