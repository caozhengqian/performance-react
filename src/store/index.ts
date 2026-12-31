import { create } from 'zustand';

interface StoreState {
    collapsed: boolean;
    currentMenu: string;
    isDark: boolean;
    updateTheme: (isDark: boolean) => void;
    updateCollapsed: () => void;
    setCurrentMenu: (menu: string) => void;
}

export const useStore = create<StoreState>((set) => ({
    collapsed: false,
    currentMenu: '/dashboard',
    isDark: false,
    updateTheme: (isDark) => set({ isDark }),
    updateCollapsed: () => set((state) => ({ collapsed: !state.collapsed })),
    setCurrentMenu: (menu) => set({ currentMenu: menu }),
}));
