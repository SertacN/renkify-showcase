import { create } from "zustand";

type ConfirmVariant = "danger" | "default";

interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  variant: ConfirmVariant;
}

interface ConfirmState {
  visible: boolean;
  options: ConfirmOptions;
  resolve: ((v: boolean) => void) | null;
  confirm: (
    o: Partial<ConfirmOptions> & Pick<ConfirmOptions, "title" | "message">,
  ) => Promise<boolean>;
  close: (result: boolean) => void;
}

const DEFAULT: ConfirmOptions = {
  title: "",
  message: "",
  confirmLabel: "",
  cancelLabel: "",
  variant: "default",
};

export const useConfirmStore = create<ConfirmState>((set, get) => ({
  visible: false,
  options: DEFAULT,
  resolve: null,
  confirm: (options) =>
    new Promise<boolean>((resolve) =>
      set({ visible: true, options: { ...DEFAULT, ...options }, resolve }),
    ),
  close: (result) => {
    get().resolve?.(result);
    set({ visible: false, resolve: null });
  },
}));
