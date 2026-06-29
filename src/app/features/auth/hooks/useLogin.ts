/**
 * src\app\features\auth\hooks\useLogin.ts
 */

import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/authService";
import { useAuthStore } from "@/app/store/authStore";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/app/shared/utils/errorHandler";
import { isProfileIncomplete } from "@/app/features/profile/utils/isProfileIncomplete";

export function useLogin() {

    const setAuth = useAuthStore(
        (state) => state.setAuth
    );

    return useMutation({

        mutationFn: authService.login,

        onSuccess: (data) => {

            setAuth(
                data.token,
                data.user
            );

            toast.success(
                "Login successful"
            );
            const role = data.user.role.name;

            if (
                role === "admin" ||
                role === "super-admin"
            ) {
                window.location.href =
                    "/admin/dashboard";
            } else if (
                isProfileIncomplete(
                    data.user.profile
                )
            ) {
                window.location.href =
                    "/portal/profile";
            } else {
                window.location.href =
                    "/portal/dashboard";
            }
        },

        onError: (error) => {
            toast.error(
                getErrorMessage(error)
            );
        },
    });

}
