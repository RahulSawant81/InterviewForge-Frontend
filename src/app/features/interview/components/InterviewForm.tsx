/**
 * src/app/features/interviews/components/InterviewForm.tsx
 */

import { Brain, Code2, Layers3, Sparkles, Target, Users } from "lucide-react";
import { useForm } from "react-hook-form";

import { CreateInterviewRequest } from "../types/interview";
import ChipSelector from "@/app/shared/components/ChipSelector";
import OptionPill from "@/app/shared/components/OptionPill";
import SelectionCard from "@/app/shared/components/SelectionCard";
import Button from "@/app/shared/components/Button";


interface Props {
    onSubmit: (data: CreateInterviewRequest) => void;
    isLoading?: boolean;
}

const technologies = [
    "PHP",
    "Laravel",
    "MySQL",
    "Vue.js",
    "React",
    "Docker",
    "Redis",
    "AWS",
    "Git",
];


export default function InterviewForm({
    onSubmit,
    isLoading = false,
}: Props) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<CreateInterviewRequest>({
        defaultValues: {
            title: "",
            type: "technical",
            difficulty: "medium",
            technologies: [],
            total_questions: 10,
        },
    });

    const difficulty = watch("difficulty");

    const totalQuestions = watch("total_questions");

    const selectedTechnologies = watch("technologies");

    const interviewType = watch("type");

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
        >
            <section className="space-y-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
                <div className="space-y-1">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                        Interview Brief
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900">
                        Define the role you want to practice for
                    </h2>
                    <p className="text-sm leading-6 text-slate-500">
                        Start with a clear title so the generated interview feels focused and relevant.
                    </p>
                </div>

                <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <Brain size={18} />
                        Interview Title
                    </label>

                    <input
                        {...register("title", {
                            required: "Interview title is required",
                        })}
                        placeholder="Senior Laravel Developer Interview"
                        className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-slate-900 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
                    />
                    {errors.title && (
                        <p className="mt-2 text-sm text-red-600">
                            {errors.title.message}
                        </p>
                    )}
                </div>
            </section>

            <section className="space-y-5 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <Layers3 size={18} className="text-violet-600" />
                        Interview Type
                    </div>
                    <p className="text-sm text-slate-500">
                        Choose the format that best matches the interview round you want to rehearse.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <SelectionCard
                        title="Technical"
                        description="Frameworks, APIs, databases and architecture."                        
                        icon={<Code2 size={24} />}
                        selected={interviewType === "technical"}
                        onClick={() => setValue("type", "technical")}
                    />

                    <SelectionCard
                        title="HR"
                        description="Behavioral, communication, ownership, teamwork and leadership."
                        icon={<Users size={24} />}
                        selected={interviewType === "hr"}
                        onClick={() => setValue("type", "hr")}
                    />

                    <SelectionCard
                        title="Mixed"
                        description="Balanced technical and behavioral flow"
                        icon={<Brain size={24} />}
                        selected={interviewType === "mixed"}
                        onClick={() => setValue("type", "mixed")}
                    />
                </div>
            </section>

            <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm md:grid-cols-2">
                <div className="space-y-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <Target size={18} className="text-violet-600" />
                            Difficulty
                        </div>
                        <p className="text-sm text-slate-500">
                            Match the challenge level to your current preparation stage.
                        </p>
                    </div>

                    <OptionPill
                        value={difficulty}
                        onChange={(value) =>
                            setValue("difficulty", value)
                        }
                        options={[
                            {
                                label: "Easy",
                                value: "beginner",
                            },
                            {
                                label: "Medium",
                                value: "intermediate",
                            },
                            {
                                label: "Hard",
                                value: "advanced",
                            },
                        ]}
                    />
                </div>

                <div className="space-y-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <Sparkles size={18} className="text-violet-600" />
                            Question Count
                        </div>
                        <p className="text-sm text-slate-500">
                            Keep it short for quick practice or expand it for a deeper mock interview.
                        </p>
                    </div>

                    <OptionPill
                        value={totalQuestions}
                        onChange={(value) => setValue("total_questions", value)}
                        options={[
                            {
                                label: "5",
                                value: 5,
                            },
                            {
                                label: "10",
                                value: 10,
                            },
                            {
                                label: "15",
                                value: 15,
                            },
                            {
                                label: "20",
                                value: 20,
                            },
                        ]}
                    />
                </div>
            </section>

            <section className="space-y-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <Code2 size={18} className="text-violet-600" />
                        Technologies
                    </div>
                    <p className="text-sm text-slate-500">
                        Select the skills you want the AI to prioritize in the interview.
                    </p>
                </div>

                <ChipSelector
                    options={technologies}
                    value={selectedTechnologies}
                    onChange={(value) =>
                        setValue("technologies", value)
                    }
                />
            </section>

            <div className="rounded-3xl border border-violet-100 bg-violet-50/80 p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold text-violet-700">
                            Ready to generate
                        </p>
                        <p className="text-sm text-violet-900/80">
                            {selectedTechnologies.length || "No"} technologies selected, {totalQuestions} questions, {difficulty} difficulty.
                        </p>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        disabled={isLoading}
                        className="min-w-[220px]"
                    >
                        {isLoading
                            ? "Creating Interview..."
                            : "Create Interview"}
                    </Button>
                </div>
            </div>
        </form>
    );
}
