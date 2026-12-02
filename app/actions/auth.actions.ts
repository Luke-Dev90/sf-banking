'use server';


import { cookies} from 'next/headers';

import { redirect } from 'next/navigation';
import { loginWithBff} from '../services/auth.service';
import { LoginFormState } from '../types/auth';

export async function loginAction(
    prevState: LoginFormState,
    formData: FormData
) : Promise<LoginFormState>{
    const email = formData.get('email')?.toString().trim() || '';
    const password = formData.get('password')?.toString().trim() || '';

    const fieldErrors: LoginFormState['fieldErrors'] = {};

    if(Object.keys(fieldErrors).length > 0){
        return { fieldErrors};
    }

    try {
        const authData = await loginWithBff({email,password});
        const cookiesStore = await cookies();

        cookiesStore.set('session_token', authData.accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 2
        });
    }catch(error){
        if(error instanceof Error && error.message === 'Unauthorized'){
            return {
                error: 'credenciales invalidas',
            };
        }
        return {
            error: 'No pudimos conectar con el servidor, Intenta nuevamente más tarde.',
        };
    }
    redirect('/dashboard');
}

export async function logoutAction(){
    const cookiesStore = await cookies();
    cookiesStore.delete('session_token');
    redirect('/auth/login');
}
