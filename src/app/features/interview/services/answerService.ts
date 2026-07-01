/**
 * src/app/features/interview/services/answerService.ts
 */

import { api } from "@/app/api/client";

export const answerService = {

    async submitAnswer(
        questionId: number,
        answer: string
    ) {

        const response = await api.post(
            `/questions/${questionId}/answer`,
            {
                answer,
            }
        );

        return response.data.data;
    },

};