/**
 * src/app/features/resume-analysis/components/ScoreCard.tsx
 */

import { Award } from "lucide-react";

interface Props {
    score: number;
    title?: string;
    labels?: [excellent: string, good: string, poor: string];
}

export default function ScoreCard({
    score,
    title = "Resume ATS Score",
    labels = ["Excellent Match", "Good Match", "Needs Improvement"],
}: Props) {

    const label =
        score >= 80
            ? labels[0]
            : score >= 60
            ? labels[1]
            : labels[2];

    const scoreColor =
        score >= 80
            ? "text-green-600"
            : score >= 60
            ? "text-yellow-600"
            : "text-red-600";

    const progressColor =
        score >= 80
            ? "bg-green-500"
            : score >= 60
            ? "bg-yellow-500"
            : "bg-red-500";

    return (
        <div className="rounded-2xl border bg-white p-8 shadow-sm">

            <div className="flex flex-col items-center text-center">

                <div className="flex items-center gap-2">

                    <Award
                        size={22}
                        className="text-blue-600"
                    />

                    <span className="text-sm font-medium uppercase tracking-wide text-gray-500">
                        {title}
                    </span>

                </div>

                <h2
                    className={`mt-4 text-7xl font-bold ${scoreColor}`}
                >
                    {score}%
                </h2>

                <p className="mt-2 text-lg font-medium text-gray-700">
                    {label}
                </p>

                <div className="mt-6 w-full">

                    <div className="h-3 rounded-full bg-slate-200">

                        <div
                            className={`h-3 rounded-full ${progressColor}`}
                            style={{
                                width: `${score}%`,
                            }}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
}