import { create } from 'zustand';

interface StoreState {
    collapsed: boolean;
    currentMenu: string;
    isDark: boolean;
    count: number;
    updateTheme: (isDark: boolean) => void;
    updateCollapsed: () => void;
    setCurrentMenu: (menu: string) => void;
    increment: () => void;
}

export const useStore = create<StoreState>((set) => ({
    collapsed: false,
    currentMenu: '/dashboard',
    isDark: false,
    count: 0,
    updateTheme: (isDark) => set({ isDark }),
    updateCollapsed: () => set((state) => ({ collapsed: !state.collapsed })),
    setCurrentMenu: (menu) => set({ currentMenu: menu }),
    increment: () => set((state) => ({ count: state.count + 1 })),
}));
