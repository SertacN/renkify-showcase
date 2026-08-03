"use client";

import { CheckCircle2, Info, XCircle } from "lucide-react";
import { useSnackbarStore } from "@/stores/use-snackbar.store";
import { cn } from "@/lib/utils";

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
} as const;

export const Snackbar = () => {
  const { visible, message, type } = useSnackbarStore();
  if (!visible) return null;

  const Icon = ICONS[type];

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div
        role="status"
        className={cn(
          "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white shadow-lg",
          type === "success" && "bg-emerald-500",
          type === "error" && "bg-rose-500",
          type === "info" && "bg-sky-500",
        )}
      >
        <Icon className="size-4 shrink-0" />
        {message}
      </div>
    </div>
  );
};
