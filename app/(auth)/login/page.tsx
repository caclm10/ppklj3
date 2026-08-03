import { LoginForm } from "@/components/auth/login-form";

function LoginPage() {
    return (
        <div className="flex h-screen items-center justify-center px-5">
            <div className="w-full max-w-lg">
                <LoginForm />
            </div>
        </div>
    );
}

export default LoginPage;
