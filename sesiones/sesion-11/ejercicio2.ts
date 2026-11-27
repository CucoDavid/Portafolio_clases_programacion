function calcularPrecioFinal(
    precio: number,
    porcentajeDescuento: number = 10
): number {
    return precio - precio * (porcentajeDescuento / 100);
}

const precioConDescuentoPredeterminado = calcularPrecioFinal(100);
const precioConDescuentoPersonalizado = calcularPrecioFinal(100, 20);

console.log(
    `Con el descuento predeterminado del 10 %, el precio final es $${precioConDescuentoPredeterminado.toFixed(2)}.`
);
console.log(
    `Con un descuento del 20 %, el precio final es $${precioConDescuentoPersonalizado.toFixed(2)}.`
);
