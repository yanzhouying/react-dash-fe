import { create } from "zustand";

import type { LoginUser } from "../types/auth";

interface AuthState {

    user: LoginUser | null;

     menuCodes: string[];

    setUser: (user: LoginUser | null) => void;

    clearUser: () => void;

}

export const useAuthStore = create<AuthState>((set) => ({

    user: null,

    menuCodes: [],

    setUser: (user) => set({ user }),

    clearUser: () => set({ user: null , menuCodes: []})

}));

