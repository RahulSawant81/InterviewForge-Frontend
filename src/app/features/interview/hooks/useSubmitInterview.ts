/**
 * src/app/features/interview/hooks/useSubmitInterview.ts
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { interviewService } from "../services/interviewService";

export function useSubmitInterview() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: (interviewId: number) =>
            interviewService.submitInterview(interviewId),

        onSuccess: (data, interviewId) => {
            queryClient.setQueryData(
                ["interview-report", interviewId],
                data.report
            );

            queryClient.invalidateQueries({
                queryKey: ["interview", interviewId],
            });

            queryClient.invalidateQueries({
                queryKey: ["interviews"],
            });
        },
    });
}
