/**
 * src/app/features/resume/services/resumeService.ts
 */

import { api } from "@/app/api/client";

import type { Resume } from "../types/resume";

export const resumeService = {
    async getResumes(): Promise<Resume[]> {

        const response =
            await api.get("/resumes");

        return response.data.data;
    },

    async uploadResume( formData: FormData ): Promise<Resume> {

        const response =
            await api.post(
                "/resumes",
                formData,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

        return response.data.data;
    },

    async deleteResume(id: number) {
        const response =
            await api.delete(
                `/resumes/${id}`
            );

        return response.data;
    }

};
