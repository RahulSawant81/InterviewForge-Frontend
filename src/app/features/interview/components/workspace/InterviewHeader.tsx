/**
 * src/app/features/interview/components/InterviewHeader.tsx
 */

import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Badge from "@/app/shared/components/Badge";

import { Interview } from "../../types/interview";

interface Props {
    interview: Interview;
}

export default function InterviewHeader({
    interview,
}: Props) {
    const navigate = useNavigate();

    return (
        <div className="flex items-start justify-between">
            <div>
                <button
                    onClick={() => navigate("/portal/interviews")}
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
                >
                    <ArrowLeft size={18} />
                    Back to Interviews
                </button>

                <h1 className="text-3xl font-bold text-slate-900">
                    {interview.title}
                </h1>

                <p className="mt-2 text-slate-500">
                    AI-powered mock interview workspace.
                </p>
            </div>

            <Badge
                variant="secondary"
            >
                {interview.status.name}
            </Badge>
        </div>
    );
}