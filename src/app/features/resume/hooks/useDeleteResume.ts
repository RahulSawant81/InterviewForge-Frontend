import { useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";

import { resumeService } from "../services/resumeService";

export function useDeleteResume() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: (
            id: number
        ) =>
            resumeService.deleteResume(id),

        onSuccess: () => {

            toast.success(
                "Resume deleted successfully"
            );

            queryClient.invalidateQueries({
                queryKey: ["resumes"],
            });

            queryClient.invalidateQueries({
                queryKey: ["dashboard-stats"],
            });
        },
    });
}
