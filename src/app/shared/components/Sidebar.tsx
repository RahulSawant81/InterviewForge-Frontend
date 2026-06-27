import { Link, NavLink } from "react-router-dom";
import { LayoutDashboard, FileText, Briefcase, BarChart3, } from "lucide-react";

const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 ${
        isActive
            ? "bg-blue-100 text-blue-600"
            : "hover:bg-slate-100"
    }`;

export default function Sidebar() {
    return ( 
        <aside className="hidden md:block w-64 min-h-screen border-r bg-white">
            <div className="border-b p-4"> 
                <h1 className="text-xl font-bold text-blue-600">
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
