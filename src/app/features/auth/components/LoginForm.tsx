import { useForm } from "react-hook-form";

import type { LoginRequest } from "../types/auth";

import { useLogin } from "../hooks/useLogin";

export default function LoginForm() {
    const {
        register,
        handleSubmit,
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
            className="space-y-4"
        >
            <div>
                <label>Email</label>

                <input
                    type="email"
                    {...register("email")}
                    className="w-full border rounded p-2"
                />
            </div>

            <div>
                <label>Password</label>

                <input
                    type="password"
                    {...register("password")}
                    className="w-full border rounded p-2"
                />
            </div>

            <button
                type="submit"
                disabled={loginMutation.isPending}
                className="w-full rounded bg-blue-600 p-2 text-white"
            >
                {loginMutation.isPending 
                    ? "Logging in..." 
                    : "Login"}
            </button>
            {loginMutation.isError && ( 
                <p className="text-red-500"> 
                    Login failed 
                </p> 
            )}
        </form>
    );

}
