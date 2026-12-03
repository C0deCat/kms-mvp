import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Preferences = {
  collapsed: Record<string, boolean>;
  widgets: Record<string, string[]>;
  dismissedBanners: Record<string, boolean>;
  dismissBanner: (key: string) => void;
  setCollapsed: (id: string, value: boolean) => void;
  setWidgets: (id: string, value: string[]) => void;
};

export const usePreferences = create<Preferences>()(
  persist(
    (set) => ({
      collapsed: {},
      widgets: {},
      dismissedBanners: {},
      dismissBanner: (key) =>
        set((state) => ({ dismissedBanners: { ...state.dismissedBanners, [key]: true } })),
      setCollapsed: (id, value) =>
        set((state) => ({ collapsed: { ...state.collapsed, [id]: value } })),
      setWidgets: (id, value) => set((state) => ({ widgets: { ...state.widgets, [id]: value } })),
    }),
    { name: 'kms-workspace-preferences' },
  ),
);
