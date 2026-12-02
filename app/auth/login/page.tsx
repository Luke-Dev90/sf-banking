import { LoginForm } from '../../components/auth/LoginForm';

export const metada = {
    title: 'Iniciar sesión',
};

export default function LoginPage() {
    return (
        <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-gray-900">Bienvenido</h1>
                <p className="mt-1 text-sm text-gray-500">
                    Inicia sesión para gestionar tu cuenta
                </p>
            </div>
            <LoginForm />
        </div>
    )
}
