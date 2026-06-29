/**
 * src/app/features/resume/hooks/useUploadResume.ts
 */

import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { getErrorMessage, } from "@/app/shared/utils/errorHandler";

import { resumeService } from "../services/resumeService";

export function useUploadResume() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn:
            resumeService.uploadResume,

        onSuccess: () => {

            console.log(
                "UPLOAD SUCCESS"
            );

            toast.success(
                "Resume uploaded successfully"
            );

            queryClient.invalidateQueries({
                queryKey: ["resumes"],
            });

            queryClient.invalidateQueries({
                queryKey: ["dashboard-stats"],
            });
        },

        onError: (error) => {
            toast.error(
                getErrorMessage(error)
            );
        },       
    });
}
