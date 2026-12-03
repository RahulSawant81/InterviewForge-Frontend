/**
 * src/app/features/interview/hooks/useInterviewAnswers.ts
 */

import { useQuery } from "@tanstack/react-query";

import { answerService } from "../services/answerService";
import { InterviewAnswer } from "../types/answer";

export function useInterviewAnswers(
    interviewId: number,
    enabled = true
) {
    return useQuery<InterviewAnswer[]>({
        queryKey: [
            "interview-answers",
            interviewId,
        ],
        queryFn: () =>
            answerService.getAnswers(
                interviewId
            ),
        enabled: !!interviewId && enabled,
    });
}
