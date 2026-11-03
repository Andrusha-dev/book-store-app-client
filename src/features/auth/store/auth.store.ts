import {create} from "zustand/react";


type AuthStatus = "checking" | "authenticated" | "guest";

interface AuthState {
    authStatus: AuthStatus;
    setAuthStatus: (authStatus: AuthStatus) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    authStatus: "checking", //По змовчуванню ставимо checking, а вже після фактичної перевірки наявності токена, буде змінений на authenticated/guest
    setAuthStatus: (authStatus: AuthStatus): void => set({authStatus}),
}));