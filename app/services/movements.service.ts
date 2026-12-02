import { cookies } from 'next/headers';
import { Movements } from '../types/movements';

const BFF_URL = process.env.BFF_API_URL;


export async function getMovements(): Promise<Movements[]> {
    const cookiesStore = await cookies();
    const token = cookiesStore.get('session_token')?.value;
    if (!BFF_URL) {
        throw new Error("BFF_URL is not defined");
    }

    const response = await fetch(`${BFF_URL}/movements`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'cache': 'no-store',
        }
    });

    if(!response.ok){
        throw new Error("Failed to fetch movements");
    }

    const data: Movements[] = await response.json();
    return data;
}

