
/**
 * hooks/useCreateInterview.ts
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { interviewService } from "../services/interviewService";

export function useCreateInterview() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: interviewService.createInterview,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["interviews"],
            });

            queryClient.invalidateQueries({
                queryKey: ["dashboard-stats"],
            });

        },

    });
}
