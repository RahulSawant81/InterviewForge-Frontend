/**
 * src/app/features/interview/hooks/useSubmitAnswer.ts
 */

import { useMutation } from "@tanstack/react-query";

import { answerService } from "../services/answerService";

export function useSubmitAnswer() {

    return useMutation({

        mutationFn: ({
            questionId,
            answer,
        }: {
            questionId: number;
            answer: string;
        }) =>
            answerService.submitAnswer(
                questionId,
                answer
            ),

    });

}