/**
 * src/app/features/interview/components/session/InterviewProgress.tsx
 */

interface Props {
    current: number;
    total: number;
}

export default function InterviewProgress({
    current,
    total,
}: Props) {

    const percentage =
        total === 0
            ? 0
            : (current / total) * 100;

    return (
        <div className="space-y-3">

            <div className="flex items-center justify-between">

                <h2 className="text-lg font-semibold">
                    Question {current} of {total}
                </h2>

                <span className="text-sm text-slate-500">
                    {Math.round(percentage)}%
                </span>

            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-200">

                <div
                    className="h-full rounded-full bg-violet-600 transition-all duration-300"
                    style={{
                        width: `${percentage}%`,
                    }}
                />

            </div>

        </div>
    );
}