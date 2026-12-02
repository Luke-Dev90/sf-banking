import { getMovements } from '../../services/movements.service';;
import { MovementTable } from '../../components/movements/MovementTable';

export const metadata = {
    title: 'Movimientos',
    description: 'Listado de movimientos registrados en la cuenta',
};

export default async  function MovementsPage(){
    const movements = await getMovements();
    return (
        <main className="mx-auto max-w-5xl px-4 py-8">
            <header className="mb-5">
                <h1 className="text-2xl font-bold text-gray-900">Movimientos</h1>
                <p className="text-sm text-gray-600">
                    Listado de movimientos registrados en la cuenta
                </p>
            </header>

            <section>
                <MovementTable movements={movements} />
            </section>
        </main>
    )
}