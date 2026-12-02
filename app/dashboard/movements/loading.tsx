export default function LoadingMovements(){
    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <div className="mb-5 h-8 w-48 animate-pulse rounded bg-gray-200">
                <div className="space-y-3 rounded-lg border border-gray-200 p-4">
                    { [...Array(5)].map( (_, index) => (
                        <div key={index} className="h-10 w-full animate-pulse rounded bg-gray-100" />
                    ))}
                </div>
            </div>
        </main>
    )
}