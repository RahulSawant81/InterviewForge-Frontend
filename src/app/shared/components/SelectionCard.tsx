/**
 * src/app/shared/components/SelectionCard.tsx
 */

import { CheckCircle2 } from "lucide-react";
import clsx from "clsx";

interface SelectionCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    selected: boolean;
    onClick: () => void;
}

export default function SelectionCard({
    title,
    description,
    icon,
    selected,
    onClick,
}: SelectionCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={selected}
            className={clsx(
                "relative w-full rounded-3xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2",
                "hover:-translate-y-1 hover:shadow-lg",
                selected
                    ? "border-violet-600 bg-gradient-to-br from-violet-50 to-white shadow-md shadow-violet-100/70"
                    : "border-slate-200 bg-white hover:border-violet-300"
            )}
        >
            {selected && (
                <CheckCircle2
                    size={22}
                    className="absolute right-4 top-4 text-violet-600"
                />
            )}

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-violet-600">
                {icon}
            </div>

            <h3 className="text-lg font-semibold text-slate-900">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
                {description}
            </p>
        </button>
    );
}
