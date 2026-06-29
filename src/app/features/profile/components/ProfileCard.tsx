/**
 * src/app/features/profile/components/ProfileCard.tsx
 */

import { Link } from "react-router-dom";

import type { Profile } from "../types/profile";

import { useAuthStore } from "@/app/store/authStore";



    

interface Props {
    profile: Profile;
}

export default function ProfileCard({profile}: Props) {

    const user = useAuthStore(
        (state) => state.user
    );

    return (
        <div className="rounded-xl border bg-white p-6 shadow-sm">

            <div className="flex items-center gap-6">

                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-green-500 text-2xl font-bold">
                    RS
                </div>

                <div>
                    <h1 className="text-3xl font-bold">
                         {user?.name}
                    </h1>
                    <p className="text-xs capitalize text-slate-500">
                        {user?.role?.name}
                    </p>

                    <p className="text-lg text-gray-600">
                        {profile.headline}
                    </p>

                    <p className="text-gray-500">
                        {profile.current_company}
                    </p>
                    <Link
                        to="/portal/profile/edit"
                        className="mt-3 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-white"
                    >
                        View & Update Profile
                    </Link>
                </div>

            </div>

        </div>
    );

}
