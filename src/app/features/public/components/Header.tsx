export default function Header() {
    return ( 

        <header className="border-b bg-white">
            <div className="container mx-auto flex items-center justify-between px-6 py-4">
                <h1 className="text-2xl font-bold text-blue-600">
                    InterviewForge
                </h1>
                <nav className="flex gap-6">
                    <a href="/">Home</a>
                    <a href="/features">Features</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                </nav>

                <div className="flex gap-3">
                    <a
                        href="/login"
                        className="rounded border px-4 py-2"
                    >
                        Login
                    </a>

                    <a
                        href="/register"
                        className="rounded bg-blue-600 px-4 py-2 text-white"
                    >
                        Register
                    </a>
                </div>
            </div>
        </header>
    );

}
