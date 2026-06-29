import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import LoadingSpinner from "@/app/shared/components/LoadingSpinner";

import ProfileForm from "../components/ProfileForm";
import { useProfile } from "../hooks/useProfile";

export default function ProfileEditPage() {
    const {
        data: profile,
        isLoading,
    } = useProfile();

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (!profile) {
        return <div>Profile not found</div>;
    }

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            <Link
                to="/portal/profile"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-violet-600"
            >
                <ArrowLeft size={18} />
                Back to Profile
            </Link>

            <ProfileForm profile={profile} />
        </div>
    );
}
