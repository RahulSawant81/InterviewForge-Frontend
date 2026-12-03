import {
BrowserRouter,
Routes,
Route,
Navigate,
} from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import AppLayout from "../layouts/AppLayout";

import HomePage from "@/app/features/public/pages/HomePage";
import LoginPage from "@/app/features/auth/pages/LoginPage";
import RegisterPage from "@/app/features/auth/pages/RegisterPage";
import AdminDashboardPage from "@/app/features/dashboard/admin/pages/DashboardPage";
import CandidateDashboardPage from "@/app/features/dashboard/candidate/pages/DashboardPage";
import ProfilePage from "@/app/features/profile/pages/ProfilePage";
import ProfileEditPage from "@/app/features/profile/pages/ProfileEditPage";
import ResumePage from "@/app/features/resume/pages/ResumePage";
import ResumeAnalysisPage from "@/app/features/resume-analysis/pages/ResumeAnalysisPage";
import InterviewListPage  from "@/app/features/interview/pages/InterviewListPage";
import InterviewCreatePage  from "@/app/features/interview/pages/InterviewCreatePage";
import InterviewWorkspacePage from "@/app/features/interview/pages/InterviewWorkspacePage";
import InterviewSessionPage from "@/app/features/interview/pages/InterviewSessionPage";
import InterviewReportPage from "@/app/features/interview/pages/InterviewReportPage";
import ReportsPage from "@/app/features/interview/pages/ReportsPage";


export default function AppRouter() {
    return ( 
        
        <BrowserRouter>
            <Routes>
                <Route path="/" element={ <HomePage />}/>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route path="/admin/dashboard" 
                    element={
                         <AppLayout>
                            <AdminDashboardPage />
                        </AppLayout>
                    }   
                />

                <Route path="/portal/dashboard"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <CandidateDashboardPage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route path="/portal/profile"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <ProfilePage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route path="/portal/profile/edit"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <ProfileEditPage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />

                <Route path="/portal/resumes"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <ResumePage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />

                <Route path="/portal/resumes/:resumeId/analysis"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <ResumeAnalysisPage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route path="/portal/interviews"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <InterviewListPage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route path="/portal/interviews/create"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <InterviewCreatePage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />

                <Route path="/portal/interviews/:interviewId"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <InterviewWorkspacePage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/portal/interviews/:interviewId/session"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <InterviewSessionPage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/portal/interviews/:interviewId/report"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <InterviewReportPage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/portal/reports"
                    element={
                        <ProtectedRoute>
                            <AppLayout>
                                <ReportsPage />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />

                <Route path="*"
                    element={
                        <Navigate
                            to="/"
                            replace
                        />
                    }
                />

                

                



            </Routes>
        </BrowserRouter>
    );

}
