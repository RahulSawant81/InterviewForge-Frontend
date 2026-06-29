import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useAuthStore } from "@/app/store/authStore";
import { getErrorMessage } from "@/app/shared/utils/errorHandler";

import { profileService } from "../services/profileService";

export function useUpdateProfile() {
    const queryClient = useQueryClient();

    const updateUserProfile = useAuthStore(
        (state) => state.updateUserProfile
    );

    return useMutation({
        mutationFn: profileService.updateProfile,

        onSuccess: (profile) => {
            updateUserProfile({
                id: profile.id,
                headline: profile.headline,
                experience_years: profile.experience_years,
                current_company: profile.current_company,
                bio: profile.bio,
            });

            queryClient.invalidateQueries({
                queryKey: ["profile"],
            });

            queryClient.invalidateQueries({
                queryKey: ["dashboard-stats"],
            });

            toast.success(
                "Profile updated successfully"
            );
        },

        onError: (error) => {
            toast.error(
                getErrorMessage(error)
            );
        },
    });
}
