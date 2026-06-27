/**
 * src/app/features/resume/hooks/useResumes.ts
 */
import { useQuery } from "@tanstack/react-query";

import { resumeService } from "../services/resumeService";

export function useResumes() {
    return useQuery({
        queryKey: ["resumes"],

        queryFn: () =>
            resumeService.getResumes(),
    });

}
