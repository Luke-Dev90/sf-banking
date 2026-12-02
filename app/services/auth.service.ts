import { AuthResponse, LoginCredentials } from '../types/auth';

const BFF_URL = process.env.BFF_API_URL;

export async function loginWithBff(credentials: LoginCredentials) : Promise<AuthResponse> {
    if(!BFF_URL){
        throw new Error('BFF API URL IS NOT DEFINED');
    }

    const response = await fetch(`${BFF_URL}/login`,{
        method: 'POST',
        headers: {
            'Content-type' : 'application/json'
        },
        body: JSON.stringify(credentials),
        cache: 'no-store',
    });
    console.log('Response:', response);
    console.log('Response status:', response.status);
    if(!response.ok){
        if(response.status === 401 || response.status === 403){
            throw new Error('Unauthorized')
        }
        throw new Error('Login failed');
    }

    return response.json();

}