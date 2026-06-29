/**
 * src/app/features/profile/pages/ProfilePage.tsx
 */

import { Link } from "react-router-dom";

import Button from "@/app/shared/components/Button";
import LoadingSpinner from "@/app/shared/components/LoadingSpinner";
import { useResumes } from "@/app/features/resume/hooks/useResumes";

import { useProfile } from "../hooks/useProfile";
import { isProfileIncomplete } from "../utils/isProfileIncomplete";

import ProfileCard from "../components/ProfileCard";
import ProfileStats from "../components/ProfileStats";
import CareerCard from "../components/CareerCard";
import SocialLinksCard from "../components/SocialLinksCard";

export default function ProfilePage() {
    const {
        data: profile,
        isLoading,
    } = useProfile();

    const {
        data: resumes,
        isLoading: isResumesLoading,
    } = useResumes();

    if (isLoading) {
        return (
            <LoadingSpinner />
        );
    }

    if (!profile) {
        return (
            <div>
                Profile not found
            </div>
        );
    }

    const needsProfileSetup = isProfileIncomplete(
        profile
    );

    const needsResumeUpload =
        !isResumesLoading &&
        !resumes?.length;

    return (
        <div className="space-y-6">
            {(needsProfileSetup || needsResumeUpload) && (
                <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
                        Complete Your Setup
                    </p>
                    <h2 className="mt-3 text-2xl font-bold text-slate-900">
                        Update your current profile and add a resume
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                        Your profile details and resume help us personalize interview questions, improve analysis quality, and recommend the next best steps.
                    </p>

                    <p className="mt-3 text-sm font-medium text-slate-700">
                        Review your current profile details below, then upload at least one resume to finish setup.
                    </p>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <Link to="/portal/profile/edit">
                            <Button className="min-w-[190px]">
                                Update Profile
                            </Button>
                        </Link>

                        <Link to="/portal/resumes">
                            <Button variant="outline" className="min-w-[190px]">
                                Upload Resume
                            </Button>
                        </Link>
                    </div>
                </div>
            )}

            <ProfileCard
                profile={profile}
            />

            <ProfileStats />

            <CareerCard
                profile={profile}
            />

            <SocialLinksCard
                profile={profile}
            />

        </div>
    );
}
