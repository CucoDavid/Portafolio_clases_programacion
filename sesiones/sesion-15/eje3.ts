const producto = {
    nombre: "Cuaderno",
    precio: 2.50,
    disponible: false
};

function agregarDisponibilidad(producto: {nombre: string;precio: number;disponible: boolean;}): void {
    producto.disponible = true;
}

console.log("Antes:", producto);

agregarDisponibilidad(producto);

console.log("Después:", producto);