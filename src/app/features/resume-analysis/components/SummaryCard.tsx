// src\app\features\resume-analysis\components\SummaryCard.tsx

import { Sparkles } from "lucide-react";

interface Props {
    summary?: string | null;
    isGenerating?: boolean;
    onGenerate?: () => void;
}

export default function SummaryCard({
    summary,
    isGenerating = false,
    onGenerate,
}: Props) {

    return (
        <div className="rounded-2xl border border-violet-200 bg-violet-50 p-6 shadow-sm">

            <div className="mb-4 flex items-center gap-3">

                <Sparkles
                    size={24}
                    className="text-violet-600"
                />

                <h2 className="text-xl font-semibold">
                    AI Executive Summary
                </h2>

            </div>

            {summary ? (

                <p className="leading-8 text-[17px] text-gray-700">
                    {summary}
                </p>

            ) : (

                <div className="space-y-4">

                    <p className="leading-7 text-gray-700">
                        No AI summary has been generated yet.
                        Click the button below to generate a concise
                        executive summary of your resume.
                    </p>

                    <button
                        onClick={onGenerate}
                        disabled={isGenerating}
                        className="rounded-lg bg-violet-600 px-4 py-2 text-white transition hover:bg-violet-700 disabled:opacity-50"
                    >
                        {isGenerating
                            ? "Generating..."
                            : "✨ Generate Summary"}
                    </button>

                </div>

            )}

        </div>
    );
}