//services/resumeAnalysisService.ts

import { api } from "@/app/api/client";

export const resumeAnalysisService = {

    async getAnalysis(
        resumeId: number
    ) {

        const response =
            await api.get(
                `/resumes/${resumeId}/analysis`
            );

        return response.data.data;
    },

    async analyzeResume(
        resumeId: number
    ) {

        const response =
            await api.post(
                `/resumes/${resumeId}/analysis`
            );

        return response.data.data;
    },


};
