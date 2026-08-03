"use client";

import Image from "next/image";
import { use, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SharePage({
  params,
}: {
  params: Promise<{ shareToken: string }>;
}) {
  const { shareToken } = use(params);
  const t = useTranslations("share");
  const tLanding = useTranslations("landing");

  const deepLink = `renkify://share/${shareToken}`;

  // Uygulama yüklüyse custom scheme onu açar; değilse sayfada kalınır
  useEffect(() => {
    window.location.href = deepLink;
  }, [deepLink]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <Image
        src="/android-chrome-512x512.png"
        alt="Renkify"
        width={96}
        height={96}
        priority
        className="rounded-3xl shadow-xl shadow-primary/20"
      />
      <h1 className="font-heading mt-8 max-w-xl text-3xl font-bold">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">{t("description")}</p>

      <Button
        size="lg"
        className="mt-8"
        render={<a href={deepLink} />}
      >
        <Smartphone className="size-5" />
        {t("openApp")}
      </Button>

      <div className="mt-12 flex flex-col items-center gap-3">
        <span className="text-sm font-medium text-muted-foreground">
          {t("noApp")}
        </span>
        <p className="max-w-sm text-sm text-muted-foreground">
          {t("storeHint")}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Badge variant="secondary">{tLanding("downloadIos")} — {tLanding("comingSoon")}</Badge>
          <Badge variant="secondary">{tLanding("downloadAndroid")} — {tLanding("comingSoon")}</Badge>
        </div>
      </div>
    </div>
  );
}
