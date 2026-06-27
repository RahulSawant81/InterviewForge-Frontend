/**
 * src\app\features\resume\components\ResumeUploadModal.tsx
 */

import { useState } from "react";

import { useUploadResume } from "../hooks/useUploadResume";

interface Props {
    open: boolean;
    onClose: () => void;
}

export default function ResumeUploadModal({
    open,
    onClose,
}: Props) {

    const [title, setTitle] =
        useState("");

    const [file, setFile] =
        useState<File | null>(null);

    const uploadResume =
        useUploadResume();

    if (!open) {
        return null;
    }

    const handleSubmit = (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        if (!title || !file) {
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
            formData,
            {
                onSuccess: () => {

                    setTitle("");
                    setFile(null);

                    onClose();
                },
            }
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

            <div className="w-full max-w-lg mx-4 rounded-2xl bg-white p-6 shadow-xl">

                <div className="mb-6 flex items-center justify-between">

                    <h2 className="text-2xl font-bold">
                        Upload Resume
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-xl text-gray-500 hover:text-black"
                    >
                        ✕
                    </button>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <div>

                        <label className="mb-2 block font-medium">
                            Resume Title
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) =>
                                setTitle(
                                    e.target.value
                                )
                            }
                            className="input"
                            placeholder="Laravel Developer Resume"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block font-medium">
                            Resume File
                        </label>

                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => {

                                const selectedFile =
                                    e.target.files?.[0];

                                if (!selectedFile) {
                                    return;
                                }

                                setFile(
                                    selectedFile
                                );

                                if (!title) {

                                    setTitle(
                                        selectedFile.name.replace(
                                            /\.[^/.]+$/,
                                            ""
                                        )
                                    );
                                }
                            }}
                            className="rounded-xl border-2 border-dashed border-gray-300 p-6 text-center"
                        />
                        <p className="mt-3 text-sm text-gray-500">
                            PDF, DOC, DOCX
                        </p>

                    </div>

                    <div className="flex justify-end gap-3 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border px-4 py-2"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={
                                uploadResume.isPending
                            }
                            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                        >
                            {uploadResume.isPending
                                ? "Uploading..."
                                : "Upload Resume"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}