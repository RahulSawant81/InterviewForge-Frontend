// src/app/features/resume/hooks/useAnalyzeResume.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { resumeService } from "../services/resumeService";

export function useAnalyzeResume() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (resumeId: number) => resumeService.analyzeResume(resumeId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["resumes"] });
        },
    });
}