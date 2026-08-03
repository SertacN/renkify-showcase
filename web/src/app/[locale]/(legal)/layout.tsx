import { LegalChrome } from "@/components/legal/legal-chrome";

export default async function LegalLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <LegalChrome locale={locale}>{children}</LegalChrome>;
}
