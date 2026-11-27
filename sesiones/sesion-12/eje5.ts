function generarMensaje(...fragmentos: string[]): string {
    return fragmentos.join(" ");
}

const mensaje = generarMensaje(
    "Su solicitud",
    "ha sido recibida",
    "correctamente."
);

console.log(mensaje);
// Su solicitud ha sido recibida correctamente.