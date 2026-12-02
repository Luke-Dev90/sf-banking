'use client';

import { useActionState} from 'react';
import { loginAction } from '../../actions/auth.actions';
import { LoginFormState } from '../../types/auth';

const initialState: LoginFormState = {};

export function LoginForm(){
    const [state, formAction, isPending] = useActionState(loginAction, initialState);
    return (
        <form action={formAction} className="space-y-5" noValidate>
            {state.error && (
                <div role="alert" className="rounded-lg border border-red-500 bg-red-50 p-3.5 text-sm text-red-700">
                    <p className="font-medium">Acceso denegado</p>
                    <p className="mt-0.5">{state.error}</p>
                </div>
            )}

        { /* mail field */}

        <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              disabled={isPending}
              placeholder="usuario@tumail.com"
              className={`mt-1 block w-full rounded-lg border px-3.5 py-2.5 text-sm shadow-sm outline-none transition-colors ${
                state.fieldErrors?.email ? 'border-red-400 focus:border-red-500' : 'border-gray-300 focus:border-blue-600'
              }`}
            />
            {state.fieldErrors?.email && (
                <p className="mt-1 text-xs text-red-600">{state.fieldErrors.email}</p>
            )}
        </div>

        <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input 
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="*********"
                disabled={isPending}
                className={`mt-1 block w-full rounded-lg border px-3.5 py-2.5 text-sm shadow-sm outline-none transition-colors
                    ${
                        state.fieldErrors?.password ? 'border-red-400 focus:border-red-500' : 'border-gray-300 focus:border-blue-600'
                    }`}
            />
            { state.fieldErrors?.password && (
                <p className="mt-1 text-xs text-red-600">{state.fieldErrors.password}</p>
            )}
        </div>

        { /* button confirm */}
            <button type="submit" disabled={isPending} className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors
            hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400">
                {isPending ? 'Cargando...' : 'Iniciar sesión'}
            </button>
        </form>
    )
}