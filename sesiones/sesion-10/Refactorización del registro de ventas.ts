import promptSync = require("prompt-sync");

const prompt = promptSync();

type Cliente = {
    tipo: "Regular" | "Estudiante" | "Docente";
    descuento: number;
};

function mostrarEncabezado(): void {
    console.log("========== SISTEMA DE REGISTRO DE VENTAS ==========");
}

function clasificarCliente(opcion: string): Cliente | null {
    switch (opcion) {
        case "1":
            return { tipo: "Regular", descuento: 0 };
        case "2":
            return { tipo: "Estudiante", descuento: 0.5 };
        case "3":
            return { tipo: "Docente", descuento: 0.1 };
        default:
            return null;
    }
}

function convertirPrecio(entrada: string): number {
    return Number.parseFloat(entrada);
}

function calcularTotal(subtotal: number, descuento: number): number {
    return subtotal - subtotal * descuento;
}

function mostrarResumen(
    nombre: string,
    cliente: Cliente,
    productos: string,
    cantidad: number,
    subtotal: number,
    total: number
): void {
    console.log(`
        ========== FACTURA ==========
        Cliente: ${nombre}
        Tipo de cliente: ${cliente.tipo}
        ----------- Productos -----------
        ${productos}
        Cantidad de productos: ${cantidad}
        Descuento aplicado: $${(subtotal - total).toFixed(2)}
        Total sin descuento: $${subtotal.toFixed(2)}
        Total a pagar: $${total.toFixed(2)}
        ================================
    `);
}

function iniciarRegistro(): void {
    mostrarEncabezado();

    const nombre = prompt("Ingrese su nombre: ");
    const opcion = prompt(`
        ¿Qué tipo de cliente es usted, ${nombre}?
        1. Cliente regular
        2. Estudiante
        3. Docente
    `);
    const cliente = clasificarCliente(opcion);

    if (cliente === null) {
        console.log("Opción no válida");
        return;
    }
    
    let subtotal = 0;
    let cantidad = 0;
    let productos = "";
    let terminar = false;

    while (!terminar) {
        const producto = prompt("Ingrese el nombre del producto: ");
        const precio = convertirPrecio(prompt("Ingrese el precio del producto: "));

        subtotal += precio;
        cantidad++;
        productos += `${producto} -> precio unitario: $${precio.toFixed(2)}\n`;
        terminar = prompt("Escriba 'fin' para terminar: ").toLowerCase() === "fin";
    }

    const total = calcularTotal(subtotal, cliente.descuento);
    mostrarResumen(nombre, cliente, productos, cantidad, subtotal, total);
}

iniciarRegistro();
