/**
 * useGenerateQuestions.ts
 */

import { useMutation } from "@tanstack/react-query";

import { interviewService } from "../services/interviewService";

export function useGenerateQuestions() {
    return useMutation({
        mutationFn: (interviewId: number) =>
            interviewService.generateQuestions(
                interviewId
            ),
    });
}