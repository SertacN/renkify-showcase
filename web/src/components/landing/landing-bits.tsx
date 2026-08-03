// Renkify-Landing tasarımının paylaşılan küçük parçaları (logo + mağaza ikonları).
// Saf sunum; "use client" gerektirmez.

import Image from "next/image";

export function BrandLogo({ sm = false }: { sm?: boolean }) {
  const size = sm ? 40 : 42;
  return (
    <Image
      src="/android-chrome-512x512.png"
      alt="Renkify"
      width={size}
      height={size}
      priority
      className={sm ? "lp-logo-img lp-logo-img--sm" : "lp-logo-img"}
    />
  );
}

export function AppleIcon({ fill = "#fff" }: { fill?: string }) {
  return (
    <svg width="22" height="26" viewBox="0 0 24 28" fill={fill} aria-hidden>
      <path d="M17 14.8c0-3 2.4-4.4 2.5-4.5-1.4-2-3.5-2.3-4.2-2.4-1.8-.2-3.5 1-4.4 1-.9 0-2.3-1-3.8-1C5 8 3 9.2 2 11.3c-2 3.6-.5 9 1.5 11.9 1 1.4 2.1 3 3.6 2.9 1.4-.1 2-.9 3.7-.9s2.2.9 3.8.9 2.5-1.4 3.5-2.8c1.1-1.6 1.5-3.1 1.6-3.2-.1 0-3-1.2-3-4.3z" />
      <path d="M14.5 5.5c.8-1 1.3-2.3 1.2-3.6-1.1.1-2.5.8-3.3 1.7-.7.8-1.4 2.1-1.2 3.4 1.3.1 2.5-.6 3.3-1.5z" />
    </svg>
  );
}

// Renkli (hero) ya da tek renk (CTA) Google Play üçgeni.
export function GooglePlayIcon({ mono = false }: { mono?: boolean }) {
  return (
    <svg width="20" height="22" viewBox="0 0 24 26" aria-hidden>
      <path d="M3 2.2 19.5 13 3 23.8z" fill={mono ? "#fff" : "#fb7ba3"} />
      {!mono && <path d="M3 2.2 12 13 3 23.8z" fill="#c79bec" />}
    </svg>
  );
}
