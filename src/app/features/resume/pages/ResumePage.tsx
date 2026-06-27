/**
 * src/app/features/resume/pages/ResumePage.tsx
 */

import { useState } from "react";
import ResumeList from "../components/ResumeList";
import ResumeUploadModal from "../components/ResumeUploadModal";
// import {FilePlus } from "lucide-react";

export default function ResumePage() {

    const [open, setOpen] =
        useState(false);

    return (
        <>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Resume Center
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage, organize and analyze your resumes.
                    </p>
                </div>

                <button
                
                    onClick={() =>
                        setOpen(true)
                    }
                    className="btn-primary"
                >
                    {/* <FilePlus size={10} /> */}
                     Upload
                    
                </button>

            </div>

            <div>

                <h2 className="mb-1 text-2xl font-semibold">
                    Resume Library
                </h2>
                <p className="mb-6 text-sm text-gray-500">
                    {/* {resumes?.length ?? 0} resumes uploaded */}
                </p>

                <ResumeList />

            </div>

            <ResumeUploadModal
                open={open}
                onClose={() =>
                    setOpen(false)
                }
            />
        </>
    );
}
