/**
 * src/app/features/resume/components/ResumeUpload.tsx
 */

import { useState } from "react";
import { useUploadResume } from "../hooks/useUploadResume";

export default function ResumeUpload() {

    const [title, setTitle] =
        useState("");

    const [file, setFile] =
        useState<File | null>(null);

    const uploadResume =
        useUploadResume();

    const handleSubmit = (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        if (!title || !file) {
            alert(
                "Title and Resume are required"
            );

            return;
        }

        const formData =
            new FormData();

        formData.append(
            "title",
            title
        );

        formData.append(
            "resume",
            file
        );

        uploadResume.mutate(
            formData
        );
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-xl border bg-white p-8 shadow-sm"
        >

            <h2 className="mb-2 text-2xl font-bold">
                Upload New Resume
            </h2>
            <p className="mb-6 text-gray-500">
                Upload PDF, DOC or DOCX files.
            </p>

            <div className="space-y-4">
                <div>
                    <label>
                        Title
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) =>
                            setTitle(
                                e.target.value
                            )
                        }
                        className="mt-1 w-full rounded-lg border p-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Resume File
                    </label>

                    <div className="rounded-xl border-2 border-dashed border-gray-300 p-6 text-center">

                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) =>
                                setFile(
                                    e.target.files?.[0] ??
                                    null
                                )
                            }
                        />

                        <p className="mt-3 text-sm text-gray-500">
                            PDF, DOC, DOCX
                        </p>

                    </div>
                </div>

                <button
                    type="submit"
                    disabled={
                        uploadResume.isPending
                    }
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                >
                    {uploadResume.isPending
                        ? "Uploading..."
                        : "Upload Resume"}
                </button>

            </div>
        </form>
    );
}
