import { LoginForm } from "./components";

const LoginPage = () => {

    return (

        <main
            className="
                flex
                min-h-screen
                items-center
                justify-center
                bg-slate-100
            "
        >

            <div
                className="
                    w-full
                    max-w-md
                    px-6
                "
            >

                <div
                    className="
                        mb-8
                        text-center
                    "
                >

                    <h1
                        className="
                            text-3xl
                            font-bold
                        "
                    >
                        React Admin
                    </h1>

                    <p
                        className="
                            mt-2
                            text-sm
                            text-slate-500
                        "
                    >
                        관리자 시스템
                    </p>

                </div>

                <LoginForm />

            </div>

        </main>

    );

};

export default LoginPage;