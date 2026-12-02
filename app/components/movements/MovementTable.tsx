import { Movements } from '../../types/movements';
import { formatCurrency, formatDate} from '@/app/utils/formatters';


interface MovementTableProps {
    movements: Movements[];
}


export function MovementTable( {movements} : MovementTableProps) {
    if(movements.length === 0){
        return(
            <div className="rounded-lg border border-gray-200 p-8 text-center text-gray-500">
                No se encontraron movimientos registrados.
            </div>
        
        );
    }
    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 bf-white text-sm">
                <thead>
                    <tr>
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Descripción</th>
                        <th className="px-4 py-3">Fecha</th>
                        <th className="px-4 py-3 text-right">Monto</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    { movements.map((movement) => {
                        const isNegative = movement.amount < 0;
                        return (
                            <tr key={movement.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 font-mono text-xs text-gray-500">
                                    {movement.id}
                                </td>
                                <td className="px-4 py-3 font-medium text-gray-900">
                                    {movement.description}
                                </td>
                                <td className="px-4 py-3 text-gray-600">
                                    { formatDate(movement.createdAt)}
                                </td>
                                <td className={`px-4 py-3 text-right font-semibold ${isNegative ? 'text-red-600' : 'text-esmerald-600'} `}>
                                    {formatCurrency(movement.amount)}
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}