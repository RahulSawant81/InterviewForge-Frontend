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

    updateUserProfile: (
        profile: Partial<NonNullable<AuthUser["profile"]>>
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

    updateUserProfile: (profile) => {
        set((state) => {
            if (!state.user) {
                return state;
            }

            const updatedUser = {
                ...state.user,
                profile: {
                    id: state.user.profile?.id ?? 0,
                    headline: state.user.profile?.headline ?? null,
                    experience_years: state.user.profile?.experience_years ?? null,
                    current_company: state.user.profile?.current_company ?? null,
                    bio: state.user.profile?.bio ?? null,
                    ...profile,
                },
            };

            localStorage.setItem(
                "user",
                JSON.stringify(updatedUser)
            );

            return {
                user: updatedUser,
            };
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
