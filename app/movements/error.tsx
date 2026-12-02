'use client';

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ErrorMovements({ error, reset}: ErrorProps){
    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
                <h2 className="text-lg font-semibold text-red-800">
                        No pudimos cargar tus movimientos.
                </h2>
                <p className="mb-2 text-sm text-red-600">
                    {error.message || 'Ocurrio un problema al cargar tus movimientos.'} 
                </p>
                <button
                    onClick={() => reset()}
                    className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                    Reintentar
                </button>
            </div>


            
        </main>
    )
}