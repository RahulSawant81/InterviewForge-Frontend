import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
    return ( 
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-full max-w-md border rounded-lg p-6 shadow">
                <h1 className="text-2xl font-bold mb-6">
                    InterviewForge Register 
                </h1>
                <RegisterForm />
            </div>
        </div>
    );
}