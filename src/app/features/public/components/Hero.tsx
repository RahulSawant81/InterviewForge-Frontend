export default function Hero() {
    return ( 
        <section className="bg-gray-50 py-24">
            <div className="container mx-auto px-6 text-center">
                <h1 className="mb-6 text-5xl font-bold">
                    Master Your Next Interview with AI
                </h1>

                <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-600">
                    Practice interviews, analyze resumes,
                    receive AI-powered feedback, and
                    improve your skills faster.
                </p>

                <div className="flex justify-center gap-4">
                    <a
                        href="/register"
                        className="rounded bg-blue-600 px-6 py-3 text-white"
                    >
                        Get Started
                    </a>

                    <a
                        href="/login"
                        className="rounded border px-6 py-3"
                    >
                        Login
                    </a>
                </div>
            </div>
        </section>
    );
}
