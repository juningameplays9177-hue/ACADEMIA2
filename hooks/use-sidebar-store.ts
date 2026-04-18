"use client";

import { create } from "zustand";

type SidebarStore = {
  isOpen: boolean;
  setOpen: (value: boolean) => void;
  toggle: () => void;
};

export const useSidebarStore = create<SidebarStore>((set) => ({
  isOpen: false,
  setOpen: (value) => set({ isOpen: value }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}));
