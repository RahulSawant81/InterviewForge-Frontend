import { NavLink } from "react-router-dom";
import { LayoutDashboard, FileText, Briefcase, BarChart3 } from "lucide-react";

const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
        isActive
            ? "bg-violet-50 text-violet-700"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

export default function Sidebar() {
    return (
        <aside className="hidden min-h-screen w-64 border-r border-slate-200 bg-white md:block">
            <div className="border-b border-slate-200 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
                    AI Career Prep
                </p>
                <h1 className="mt-2 text-xl font-bold text-slate-900">
                    InterviewForge
                </h1>
            </div>

            <nav className="p-4">
                <ul className="space-y-4">
                    <li>
                        <NavLink to="/portal/dashboard" className={navClass}>
                            <LayoutDashboard size={20} />
                            Dashboard
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/portal/resumes" className={navClass}>
                            <FileText size={20} />
                            Resumes
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/portal/interviews" className={navClass}>
                            <Briefcase size={20} />
                            Interviews
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/portal/reports" className={navClass}>
                            <BarChart3 size={20} />
                            Reports
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}
