export default function AuthLayout({children} : {children: React.ReactNode}){
    return (
        <html>
            <body>
<div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
            {children}
        </div>
            </body>
        </html>
        
    );
}