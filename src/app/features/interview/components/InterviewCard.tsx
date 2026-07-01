/**
 * src/app/features/interviews/components/InterviewCard.tsx
 */

import { useNavigate } from "react-router-dom";
import {
    Calendar,
    Circle,
    Clock,
    FileText,
    Play,
} from "lucide-react";

import { Interview } from "../types/interview";

interface Props {
    interview: Interview;
    onClick?: () => void;
}

export default function InterviewCard({
    interview,
    onClick,
}: Props) {

    const statusColor = {
        draft: "bg-gray-100 text-gray-700",
        started: "bg-blue-100 text-blue-700",
        completed: "bg-green-100 text-green-700",
    };
    const navigate = useNavigate()

    return (

        <div
            onClick={onClick}
            className="cursor-pointer rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
        >

            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <FileText
                            size={20}
                            className="text-violet-600"
                        />
                        <h2 className="text-lg font-semibold">
                            {interview.title}
                        </h2>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">
                            {interview.type.name}
                        </span>
                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs text-orange-700">
                            {interview.difficulty.name}
                        </span>
                        <span
                            className={`rounded-full px-3 py-1 text-xs ${
                                statusColor[
                                    interview.status.value as keyof typeof statusColor
                                ] ?? "bg-gray-100 text-gray-700"
                            }`}
                        >
                            {interview.status.name}
                        </span>
                    </div>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Circle size={16} />
                    {interview.total_questions} Questions
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} />
                    {interview.difficulty.name}
                </div>
                <div className="col-span-2 flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={16} />
                    Created{" "}
                    {new Date(
                        interview.created_at
                    ).toLocaleDateString()}
                </div>
            </div>
            <div className="mt-6 flex justify-end">
                <button
                    onClick={() =>{
                        if (interview.status.value === "completed") {
                            navigate(`/portal/interviews/${interview.id}/report`);
                        } else {
                            navigate(`/portal/interviews/${interview.id}`);
                        }
                    }}
                    className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm text-white transition hover:bg-violet-700"
                >
                    <Play size={16} />                    
                    {interview.status.value === "completed"
                        ? "View Report"
                        : "Continue"}

                </button>
            </div>
        </div>
    );
}