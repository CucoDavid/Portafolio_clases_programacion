function masalto(ventas: number[]): number {
    if (ventas.length === 0) {
        throw new Error("El arreglo de ventas está vacío.");
    }

    const primeraVenta = ventas[0];
    if (primeraVenta === undefined) {
        throw new Error("No se pudo obtener la primera venta.");
    }

    let max = primeraVenta;
    for (const venta of ventas) {
        if (venta > max) {
            max = venta;
        }
    }
    return max;
}

const ventas = [100, 200, 150, 300, 250];
const resultado = masalto(ventas);
console.log(`La venta más alta es: ${resultado}`);