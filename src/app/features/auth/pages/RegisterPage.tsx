import { Link } from "react-router-dom";

import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.14),_transparent_30%),linear-gradient(180deg,_#f8fafc,_#ffffff)] px-6 py-12">
            <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <div className="mb-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                        InterviewForge
                    </p>
                    <h1 className="mt-3 text-3xl font-bold text-slate-900">
                        Create your account
                    </h1>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Start building better resumes, practicing interviews, and tracking your job-readiness in one place.
                    </p>
                </div>

                <RegisterForm />

                <p className="mt-6 text-center text-sm text-slate-500">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-violet-600 hover:text-violet-700"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
