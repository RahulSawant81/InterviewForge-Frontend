//Button.tsx

import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline" | "danger";
    fullWidth?: boolean;
}

export default function Button({
    children,
    variant = "primary",
    fullWidth = false,
    className,
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            className={clsx(
                "inline-flex items-center justify-center rounded-xl px-5 py-3 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
                fullWidth && "w-full",

                {
                    "bg-violet-600 text-white shadow-sm hover:bg-violet-700 hover:shadow-md":
                        variant === "primary",

                    "bg-gray-100 text-gray-800 hover:bg-gray-200":
                        variant === "secondary",

                    "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50":
                        variant === "outline",

                    "bg-red-600 text-white hover:bg-red-700":
                        variant === "danger",
                },

                className
            )}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
