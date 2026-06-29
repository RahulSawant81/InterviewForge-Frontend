/**
 * src\app\shared\components\OptionPill.tsx
 */

import clsx from "clsx";

interface Option<T extends string | number> {
    label: string;
    value: T;
}

interface OptionPillProps<T extends string | number> {
    label?: string;
    options: Option<T>[];
    value: T;
    onChange: (value: T) => void;
}

export default function OptionPill<T extends string | number>({
    label,
    options,
    value,
    onChange,
}: OptionPillProps<T>) {
    return (
        <div className="space-y-3">
            {label && (
                <label className="text-sm font-semibold text-gray-700">
                    {label}
                </label>
            )}

            <div className="flex flex-wrap gap-3">
                {options.map((option) => {
                    const selected = option.value === value;

                    return (
                        <button
                            key={String(option.value)}
                            type="button"
                            onClick={() => onChange(option.value)}
                            aria-pressed={selected}
                            className={clsx(
                                "rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2",
                                selected
                                    ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                                    : "border-slate-300 bg-white text-slate-700 hover:border-violet-400 hover:text-violet-600"
                            )}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
