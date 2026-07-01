/**
 * useStartInterview.ts
 */

import { useMutation } from "@tanstack/react-query";

import { interviewService } from "../services/interviewService";

export function useStartInterview() {
    return useMutation({
        mutationFn: (interviewId: number) =>
            interviewService.startInterview(
                interviewId
            ),
    });
}
