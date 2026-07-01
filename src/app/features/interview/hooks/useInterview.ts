/**
 * src/app/features/interview/hooks/useInterview.ts
 */

import { useQuery } from "@tanstack/react-query";

import { interviewService } from "../services/interviewService";
import { Interview } from "../types/interview";

export function useInterview(
    interviewId: number
) {
    return useQuery<Interview>({
        queryKey: [
            "interview",
            interviewId,
        ],
        queryFn: () =>
            interviewService.getInterview(
                interviewId
            ),
        enabled: !!interviewId,
    });
}