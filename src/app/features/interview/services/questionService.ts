/**
 * src/app/features/interview/services/questionService.ts
 */

import { api } from "@/app/api/client";

export const questionService = {

    async getQuestions(
        interviewId: number
    ) {

        const response = await api.get(
            `/interviews/${interviewId}/questions`
        );

        return response.data.data;
    },

};

