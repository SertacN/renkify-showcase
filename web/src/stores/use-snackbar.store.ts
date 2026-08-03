import { create } from "zustand";

type SnackbarType = "success" | "error" | "info";

interface SnackbarState {
  visible: boolean;
  message: string;
  type: SnackbarType;
  show: (message: string, type?: SnackbarType) => void;
  hide: () => void;
}

let hideTimeout: ReturnType<typeof setTimeout> | null = null;

export const useSnackbarStore = create<SnackbarState>((set) => ({
  visible: false,
  message: "",
  type: "success",
  show: (message, type = "success") => {
    if (hideTimeout) clearTimeout(hideTimeout);
    set({ visible: true, message, type });
    hideTimeout = setTimeout(() => {
      set({ visible: false });
      hideTimeout = null;
    }, 3000);
  },
  hide: () => {
    if (hideTimeout) {
      clearTimeout(hideTimeout);
      hideTimeout = null;
    }
    set({ visible: false });
  },
}));
