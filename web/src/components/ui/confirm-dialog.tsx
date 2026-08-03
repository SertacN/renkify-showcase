"use client";

import { useTranslations } from "next-intl";
import { useConfirmStore } from "@/stores/use-confirm.store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const ConfirmDialog = () => {
  const t = useTranslations("common");
  const { visible, options, close } = useConfirmStore();

  return (
    <Dialog open={visible} onOpenChange={(open) => !open && close(false)}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{options.title}</DialogTitle>
          <DialogDescription>{options.message}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => close(false)}>
            {options.cancelLabel || t("cancel")}
          </Button>
          <Button
            variant={options.variant === "danger" ? "destructive" : "default"}
            onClick={() => close(true)}
          >
            {options.confirmLabel || t("confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
