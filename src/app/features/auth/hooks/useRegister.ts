/**
 * src\app\features\auth\hooks\useRegister.ts
 */

import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { authService } from "../services/authService";
import { getErrorMessage } from "@/app/shared/utils/errorHandler";

export function useRegister() {
    return useMutation({
        mutationFn: authService.register,

        onSuccess: () => {
            toast.success(
                "Account created. Please log in and complete your profile."
            );

            window.location.href = "/login";
        },

        onError: (error) => {
            toast.error(
                getErrorMessage(error)
            );
        },
    });
}
