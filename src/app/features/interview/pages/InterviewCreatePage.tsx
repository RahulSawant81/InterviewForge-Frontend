/**
 * src/app/features/interviews/pages/InterviewCreatePage.tsx
 */

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, BriefcaseBusiness, CheckCircle2, WandSparkles } from "lucide-react";

import InterviewForm from "../components/InterviewForm";
import { useCreateInterview } from "../hooks/useCreateInterview";
import { CreateInterviewRequest } from "../types/interview";

export default function InterviewCreatePage() {

    const navigate = useNavigate();

    const mutation = useCreateInterview();

    function handleSubmit(
        data: CreateInterviewRequest
    ) {

        mutation.mutate(data, {
            onSuccess: (interview) => {
                toast.success("Interview created successfully.");
                navigate(`/portal/interviews/${interview.id}`);
            },
        });
    }

    return (
        <div className="mx-auto max-w-7xl space-y-6">

            <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-violet-600"
            >
                <ArrowLeft size={18} />
                Back
            </button>

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.65fr]">
                <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.18),_transparent_35%),linear-gradient(135deg,_#ffffff,_#f8fafc)] px-8 py-8">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
                            <WandSparkles size={14} />
                            AI Interview Builder
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Create a polished mock interview in minutes
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                            Configure the role, focus areas, and level of difficulty. We will turn it into a structured interview experience that feels closer to a real hiring round.
                        </p>
                    </div>

                    <div className="p-6 sm:p-8">
                        <InterviewForm
                            onSubmit={handleSubmit}
                            isLoading={mutation.isPending}
                        />
                    </div>
                </div>

                <aside className="space-y-6">
                    <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-violet-200">
                            <BriefcaseBusiness size={22} />
                        </div>
                        <h2 className="text-2xl font-semibold">
                            Better interview prep starts with better structure
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-slate-300">
                            A focused setup helps the AI produce stronger questions, more realistic pacing, and clearer evaluation coverage.
                        </p>
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-900">
                            What makes this feel professional
                        </h3>
                        <div className="mt-5 space-y-4">
                            {[
                                "Clear interview type selection for each round",
                                "Difficulty control to match junior to senior prep",
                                "Technology targeting for role-specific questions",
                                "Flexible question counts for short or deep sessions",
                            ].map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <CheckCircle2 size={18} className="mt-0.5 text-violet-600" />
                                    <p className="text-sm leading-6 text-slate-600">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-violet-100 bg-violet-50 p-6 shadow-sm">
                        <p className="text-sm font-semibold text-violet-700">
                            Recommendation
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                            For most users, a mixed interview with 10 questions and 2 to 4 technologies gives the best balance between realism and completion time.
                        </p>
                    </div>
                </aside>
            </div>
        </div>

    );

}
