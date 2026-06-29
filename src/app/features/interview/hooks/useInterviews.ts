/**
 * hooks/useInterviews.ts
 */

import { useQuery } from "@tanstack/react-query";

import { interviewService } from "../services/interviewService";
import { Interview } from "../types/interview";

export function useInterviews() {
    return useQuery<Interview[]>({
        queryKey: ["interviews"],
        queryFn: interviewService.getInterviews,
    });
}