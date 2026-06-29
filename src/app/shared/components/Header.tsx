/**
 * src/app/shared/components/Header.tsx
 */

import { Link } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, LogOut, UserCircle2 } from "lucide-react";

import { useAuthStore } from "@/app/store/authStore";

export default function Header() {
    const [open, setOpen] = useState(false);

    const user = useAuthStore(
        (state) => state.user
    );

    const logout = useAuthStore(
        (state) => state.logout
    );

    const handleLogout = () => {
        logout();
        window.location.href = "/login";
    };

    return (
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
            <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600">
                    Candidate Portal
                </p>
                <h2 className="text-lg font-semibold text-slate-900">
                    Dashboard
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative">
                    <button
                        onClick={() =>
                            setOpen(!open)
                        }
                        className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-2 transition hover:bg-slate-50"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 font-semibold text-white">
                            {user?.name?.charAt(0)}
                        </div>

                        <div className="text-left">
                            <p className="font-medium text-slate-900">
                                {user?.name}
                            </p>

                            <p className="text-xs capitalize text-slate-500">
                                {user?.role?.name}
                            </p>
                        </div>

                        <ChevronDown size={16} className="text-slate-400" />
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
                            <Link
                                to="/portal/profile"
                                className="flex items-center gap-2 rounded-xl px-4 py-3 text-slate-700 transition hover:bg-slate-100"
                            >
                                <UserCircle2 size={16} />
                                My Profile
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-slate-700 transition hover:bg-slate-100"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
