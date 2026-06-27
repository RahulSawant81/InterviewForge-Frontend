import type { ReactNode } from "react";

import Sidebar from "@/app/shared/components/Sidebar";
import Header from "@/app/shared/components/Header";

interface Props {
children: ReactNode;
}

export default function AdminLayout({children}: Props) {
    return (
        <div className="flex">

            <Sidebar />

            <div className="flex-1">

                <Header />

                <main className="p-6">
                    {children}
                </main>

            </div>

        </div>
    );

}
