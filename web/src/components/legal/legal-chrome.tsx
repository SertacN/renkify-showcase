"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "../../../i18n/navigation";

// Yasal sayfa kabuğu — anasayfa (Renkify-Landing) sıcak paletiyle, daima açık
// (light) görünür. Header: logo + dil; footer: yasal bağlantılar + iletişim.
const LEGAL_LINKS = [
  { href: "/privacy", key: "privacy" },
  { href: "/terms", key: "terms" },
  { href: "/kvkk", key: "kvkk" },
  { href: "/cookies", key: "cookies" },
  { href: "/contact", key: "contact.title" },
] as const;

const LANGS = ["tr", "en"] as const;

export function LegalChrome({
  locale,
  children,
}: {
  locale: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("landing");
  const pathname = usePathname();
  const l = locale === "en" ? "en" : "tr";
  const year = new Date().getFullYear();

  return (
    <div
      className="flex min-h-full flex-col bg-[#FFF6EF] text-[#5A4450]"
      style={{ fontFamily: "var(--font-nunito), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#F4E6DB] bg-[rgba(255,246,239,0.85)] backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3.5">
          <Link
            href="/"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
          >
            <Image
              src="/android-chrome-512x512.png"
              alt="Renkify"
              width={36}
              height={36}
              className="rounded-xl"
            />
            <span
              className="text-xl font-extrabold text-[#E85F8C]"
              style={{ fontFamily: "var(--font-baloo-2), sans-serif" }}
            >
              Renkify
            </span>
          </Link>
          <div className="flex items-center gap-1 rounded-full border border-[#F4E6DB] bg-white p-1">
            {LANGS.map((lang) => (
              <Link
                key={lang}
                href={pathname}
                locale={lang}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  l === lang
                    ? "bg-[#FB7BA3] text-white"
                    : "text-[#A28D99] hover:text-[#5A4450]"
                }`}
              >
                {lang.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* İçerik */}
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#F4E6DB] bg-white">
        <div className="mx-auto max-w-3xl px-6 py-8">
          <nav className="mb-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map(({ href, key }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-[#A28D99] transition-colors hover:text-[#E85F8C]"
              >
                {t(key)}
              </Link>
            ))}
          </nav>
          <p className="text-center text-xs text-[#A28D99]">
            © {year} Renkify ·{" "}
            <a
              href="mailto:legal@renkify.net"
              className="transition-colors hover:text-[#E85F8C]"
            >
              legal@renkify.net
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
