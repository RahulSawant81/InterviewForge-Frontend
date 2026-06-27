/**
 * src/app/shared/components/Header.tsx
 */

import { Link } from "react-router-dom";
import { useState } from "react";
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
        <header className="flex items-center justify-between border-b bg-white px-6 py-4">
            <h2 className="text-lg font-semibold">
                Dashboard
            </h2>

            <div className="flex items-center gap-4">
                <div className="relative">
                    <button
                    onClick={() =>
                        setOpen(!open)
                        }
                        className="flex items-center gap-3 rounded-lg border px-4 py-2 hover:bg-slate-50"

                    >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                        {user?.name?.charAt(0)}
                    </div>

                    <div className="text-left">
                        <p className="font-medium">
                            {user?.name}
                        </p>

                        <p className="text-xs text-gray-500">
                            {user?.role?.name}
                        </p>
                    </div>

                    </button>


                    {open && (

                        <div className="absolute right-0 mt-2 w-52 rounded-lg border bg-white shadow-lg">

                            <Link
                                to="/portal/profile"
                                className="block px-4 py-3 hover:bg-gray-100"
                            >
                                My Profile
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="block w-full px-4 py-3 text-left hover:bg-gray-100"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </header>
    );

}
