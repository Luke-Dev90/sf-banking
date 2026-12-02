export function formatCurrency(amount: number) {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS"
    }).format(amount);
}

export function formatDate(isoDate: string){
    const date = new Date(isoDate);
    return new Intl.DateTimeFormat('es-AR',{
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(date);
}