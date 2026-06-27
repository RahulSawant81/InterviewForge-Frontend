/**
 * src\app\store\authStore.ts
 */
import { create } from "zustand";

import type { AuthUser } from "@/app/features/auth/types/auth";

interface AuthState {
    token: string | null;
    user: AuthUser | null;

    setAuth: (
        token: string,
        user: AuthUser
    ) => void;

    logout: () => void;

}

export const useAuthStore =
    create<AuthState>((set) => ({

        token: localStorage.getItem("token"),

        user: localStorage.getItem("user")
            ? (JSON.parse(
                localStorage.getItem("user")!
            ) as AuthUser)
            : null,

        setAuth: (token, user) => {

            console.log(
                "SET AUTH CALLED",
                user
            );
            
            localStorage.setItem(
                "token",
                token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            set({
                token,
                user,
            });
        },

    logout: () => {
        localStorage.removeItem(
            "token"
        );

        localStorage.removeItem(
            "user"
        );

        set({
            token: null,
            user: null,
        });
    },
}));