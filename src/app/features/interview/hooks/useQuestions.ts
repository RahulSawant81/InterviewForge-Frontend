/**
 * src/app/features/interview/hooks/useQuestions.ts
 * 
 */

import { useQuery } from "@tanstack/react-query";

import { questionService } from "../services/questionService";
import { Question } from "../types/question";

export function useQuestions(
    interviewId: number
) {

    return useQuery<Question[]>({

        queryKey: [
            "questions",
            interviewId,
        ],

        queryFn: () =>
            questionService.getQuestions(
                interviewId
            ),

        enabled: !!interviewId,

    });

}