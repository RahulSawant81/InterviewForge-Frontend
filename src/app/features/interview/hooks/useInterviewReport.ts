/**
 * src/app/features/interview/hooks/useInterviewReport.ts
 */

import { useQuery } from "@tanstack/react-query";

import { interviewService } from "../services/interviewService";
import { InterviewReport } from "../types/report";

export function useInterviewReport(
    interviewId: number,
    enabled = true
) {
    return useQuery<InterviewReport>({
        queryKey: [
            "interview-report",
            interviewId,
        ],
        queryFn: () =>
            interviewService.getReport(
                interviewId
            ),
        enabled: !!interviewId && enabled,
    });
}
