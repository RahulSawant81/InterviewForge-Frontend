//hooks/useResumeAnalysis.ts

import { useQuery } from "@tanstack/react-query";

import { resumeAnalysisService }
from "../services/resumeAnalysisService";

export function useResumeAnalysis(
resumeId: number
) {
    return useQuery({
        queryKey: [
            "resume-analysis",
            resumeId,
        ],

        queryFn: () =>
            resumeAnalysisService.getAnalysis(
                resumeId
            ),
    });

}
