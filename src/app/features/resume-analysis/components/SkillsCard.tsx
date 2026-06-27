/**
 * src/app/features/resume-analysis/components/SkillsCard.tsx
 */

import {
    Code2,
    CircleAlert,
} from "lucide-react";

interface Props {
    title: string;
    items: string[];
    type?: "skills" | "missing";
}

export default function SkillsCard({
    title,
    items,
    type = "skills",
}: Props) {

    if (!items.length) {
        return null;
    }

    const isMissing =
        type === "missing";

    return (
        <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <div className="mb-4 flex items-center gap-2">

                {isMissing ? (
                    <CircleAlert
                        size={20}
                        className="text-red-600"
                    />
                ) : (
                    <Code2
                        size={20}
                        className="text-blue-600"
                    />
                )}

                <h2 className="text-lg font-semibold">
                    {title} ({items.length})
                </h2>

            </div>

            <div className="flex flex-wrap gap-2">

                {items.map((item) => (
                    <span
                        key={item}
                        className={
                            isMissing
                                ? "rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700"
                                : "rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                        }
                    >
                        {item}
                    </span>
                ))}

            </div>

        </div>
    );
}