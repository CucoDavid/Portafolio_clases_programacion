function saludo(nombre: string, apellido?: string): string {
    const nombreCompleto = apellido ? `${nombre} ${apellido}` : nombre;
    return `Bienvenido a la Universidad de Oriente, ${nombreCompleto}.`;
}

const saludoConApellido = saludo("Ana", "García");
const saludoSoloNombre = saludo("Carlos");

console.log(saludoConApellido);
console.log(saludoSoloNombre);