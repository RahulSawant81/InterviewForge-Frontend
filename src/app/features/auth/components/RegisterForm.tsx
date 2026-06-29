import { useForm } from "react-hook-form";

import Button from "@/app/shared/components/Button";

import type { RegisterRequest } from "../types/auth";
import { useRegister } from "../hooks/useRegister";

export default function RegisterForm() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<RegisterRequest>();

    const registerMutation = useRegister();
    const password = watch("password");

    const onSubmit = (
        data: RegisterRequest
    ) => {
        registerMutation.mutate(data);
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
        >
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Full Name
                </label>

                <input
                    {...register("name", {
                        required: "Name is required",
                    })}
                    placeholder="Rahul Sawant"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
                />

                {errors.name && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.name.message}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                </label>

                <input
                    type="email"
                    {...register("email", {
                        required: "Email is required",
                    })}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
                />

                {errors.email && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.email.message}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Password
                </label>

                <input
                    type="password"
                    {...register("password", {
                        required: "Password is required",
                        minLength: {
                            value: 8,
                            message: "Password must be at least 8 characters",
                        },
                    })}
                    placeholder="Create a secure password"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
                />

                {errors.password && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.password.message}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Confirm Password
                </label>

                <input
                    type="password"
                    {...register("password_confirmation", {
                        required: "Please confirm your password",
                        validate: (value) =>
                            value === password || "Passwords do not match",
                    })}
                    placeholder="Repeat your password"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
                />

                {errors.password_confirmation && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.password_confirmation.message}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={registerMutation.isPending}
                className="py-3.5"
            >
                {registerMutation.isPending
                    ? "Creating account..."
                    : "Create Account"}
            </Button>

            {registerMutation.isError && (
                <p className="text-sm text-red-600">
                    Unable to create your account right now.
                </p>
            )}
        </form>
    );
}
