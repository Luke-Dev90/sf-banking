'use client';

import Link from 'next/link';
import { logoutAction } from '@/app/actions/auth.actions';
import { usePathname } from 'next/navigation';

const MENU_ITEMS = [
    { label: 'Inicio', href: '/dashboard'},
    { label: 'Movimientos', href: '/dashboard/movements'},
]

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="flex w-64 flex-col border-r border-gray-200 bg-white">
            <div className="flex h-16 items-center border-b border-gray-200 px-6">
                <span className="text-lg font-bold text-gray-900">Banco San Fernando</span>
            </div>
            <nav className="flex-1 space-y-1 p-4">
                { MENU_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={ `flex items-center rounded-lg px-4 py-2.5 font-medium transition-colors 
                                ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                                    {item.label}
                        </Link>
                    );
                })}
                <form action={logoutAction}>
                    <button
                    type="submit"
                    className="w-full rounded-lg px-4 py-2.5 text-left font-medium text-gray-700 hover:bg-gray-100">
                        Cerrar sesión
                    </button>
                </form>
            </nav>
        </aside>
    )
}