/**
 * src/app/shared/components/ChipSelector.tsx
 */

import clsx from "clsx";
import { Check } from "lucide-react";

interface ChipSelectorProps {
    label?: string;
    options: string[];
    value: string[];
    onChange: (value: string[]) => void;
}

export default function ChipSelector({
    label,
    options,
    value,
    onChange,
}: ChipSelectorProps) {
    function toggle(option: string) {
        if (value.includes(option)) {
            onChange(value.filter((item) => item !== option));
        } else {
            onChange([...value, option]);
        }
    }

    return (
        <div className="space-y-3">
            {label && (
                <label className="text-sm font-semibold text-gray-700">
                    {label}
                </label>
            )}

            <div className="flex flex-wrap gap-3">
                {options.map((option) => {
                    const selected = value.includes(option);

                    return (
                        <button
                            key={option}
                            type="button"
                            onClick={() => toggle(option)}
                            aria-pressed={selected}
                            className={clsx(
                                "flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2",
                                selected
                                    ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                                    : "border-slate-300 bg-white text-slate-700 hover:border-violet-400 hover:text-violet-600"
                            )}
                        >
                            {selected && (
                                <Check size={16} />
                            )}

                            {option}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
