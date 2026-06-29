import { useForm } from "react-hook-form";

import Button from "@/app/shared/components/Button";

import type { LoginRequest } from "../types/auth";
import { useLogin } from "../hooks/useLogin";

export default function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginRequest>();

    const loginMutation = useLogin();

    const onSubmit = (
        data: LoginRequest
    ) => {
        loginMutation.mutate(data);
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
        >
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
                    })}
                    placeholder="Enter your password"
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-100"
                />

                {errors.password && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.password.message}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loginMutation.isPending}
                className="py-3.5"
            >
                {loginMutation.isPending
                    ? "Logging in..."
                    : "Login"}
            </Button>

            {loginMutation.isError && (
                <p className="text-sm text-red-600">
                    Unable to sign in. Please check your details.
                </p>
            )}
        </form>
    );
}
