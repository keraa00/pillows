import { create } from "zustand";

type ToastAction = { label: string; onAction: () => void };

export type Toast = { id: number; message: string; action?: ToastAction };

export type OverlayName = "bag" | "search" | "nav";

type UIState = {
  overlay: OverlayName | null;
  /** Overlays stay mounted after their first open, so they can animate out. */
  seen: Record<OverlayName, boolean>;
  toast: Toast | null;
  open: (overlay: OverlayName) => void;
  close: () => void;
  showToast: (message: string, action?: ToastAction) => void;
  dismissToast: (id: number) => void;
};

let nextToastId = 1;

// Overlays are exclusive: opening one closes whatever else was open.
export const useUI = create<UIState>()((set) => ({
  overlay: null,
  seen: { bag: false, search: false, nav: false },
  toast: null,
  open: (overlay) =>
    set((state) => ({ overlay, seen: { ...state.seen, [overlay]: true } })),
  close: () => set({ overlay: null }),
  showToast: (message, action) =>
    set({ toast: { id: nextToastId++, message, action } }),
  dismissToast: (id) =>
    set((state) => (state.toast?.id === id ? { toast: null } : state)),
}));
