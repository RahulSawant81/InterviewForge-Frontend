/**
 * /hooks/useAnalyzeResume.ts
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { resumeAnalysisService } from "../services/resumeAnalysisService";

export function useAnalyzeResume(
    resumeId: number
) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () =>
            resumeAnalysisService.analyzeResume(
                resumeId
            ),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "resume-analysis",
                    resumeId,
                ],
            });
        },
    });
}