import { useEffect } from "react";
import { useForm } from "react-hook-form";

import Button from "@/app/shared/components/Button";

import type { Profile, UpdateProfileRequest } from "../types/profile";
import { useUpdateProfile } from "../hooks/useUpdateProfile";

interface Props {
    profile: Profile;
}

export default function ProfileForm({
    profile,
}: Props) {
    const updateProfile = useUpdateProfile();

    const {
        register,
        handleSubmit,
        reset,
    } = useForm<UpdateProfileRequest>({
        defaultValues: {
            headline: profile.headline ?? "",
            experience_years: profile.experience_years ?? "",
            current_company: profile.current_company ?? "",
            current_ctc: profile.current_ctc ?? "",
            expected_ctc: profile.expected_ctc ?? "",
            linkedin_url: profile.linkedin_url ?? "",
            github_url: profile.github_url ?? "",
            portfolio_url: profile.portfolio_url ?? "",
            bio: profile.bio ?? "",
        },
    });

    useEffect(() => {
        reset({
            headline: profile.headline ?? "",
            experience_years: profile.experience_years ?? "",
            current_company: profile.current_company ?? "",
            current_ctc: profile.current_ctc ?? "",
            expected_ctc: profile.expected_ctc ?? "",
            linkedin_url: profile.linkedin_url ?? "",
            github_url: profile.github_url ?? "",
            portfolio_url: profile.portfolio_url ?? "",
            bio: profile.bio ?? "",
        });
    }, [profile, reset]);

    return (
        <form
            onSubmit={handleSubmit((data) =>
                updateProfile.mutate(data)
            )}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"
        >
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                    Update Profile
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                    Add your current details so the app can personalize interviews and resume analysis.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <input {...register("headline")} placeholder="Headline" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <input {...register("experience_years")} placeholder="Experience in years" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <input {...register("current_company")} placeholder="Current company" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <input {...register("current_ctc")} placeholder="Current CTC" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <input {...register("expected_ctc")} placeholder="Expected CTC" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <input {...register("linkedin_url")} placeholder="LinkedIn URL" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <input {...register("github_url")} placeholder="GitHub URL" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <input {...register("portfolio_url")} placeholder="Portfolio URL" className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
                <textarea {...register("bio")} placeholder="Short bio" rows={5} className="md:col-span-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3" />
            </div>

            <div className="mt-6">
                <Button
                    type="submit"
                    disabled={updateProfile.isPending}
                >
                    {updateProfile.isPending
                        ? "Saving..."
                        : "Save Profile"}
                </Button>
            </div>
        </form>
    );
}
