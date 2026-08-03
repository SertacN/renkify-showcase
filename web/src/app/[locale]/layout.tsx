import type { Metadata, Viewport } from "next";
import { Inter, Baloo_2, Nunito } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "../../../i18n/routing";
import { Providers } from "@/components/providers/providers";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

// Landing sayfası tipografisi (Renkify-Landing tasarımı): başlıklar Baloo 2, gövde Nunito.
const baloo = Baloo_2({
  variable: "--font-baloo-2",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
});
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700", "800"],
});

// Logo (public/icon.png) zemini krem → açık temada pembe, koyu temada plum.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FB7BA3" },
    { media: "(prefers-color-scheme: dark)", color: "#2B2128" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landing" });
  const title = "Renkify — " + t("tagline");
  const description = t("subtitle");
  return {
    metadataBase: new URL("https://renkify.net"),
    title,
    description,
    // OG/Twitter görselleri app/opengraph-image.tsx dosya kuralından gelir.
    openGraph: {
      title,
      description,
      siteName: "Renkify",
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${baloo.variable} ${nunito.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider messages={messages}>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
