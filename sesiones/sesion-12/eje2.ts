/**
 * Retorna el promedio de las notas, o null si no se recibe ninguna.
 */
function calcularPromedio(...notas: number[]): number | null {
    if (notas.length === 0) {
        return null;
    }

    let suma = 0;
    for (const nota of notas) {
        suma += nota;
    }

    return suma / notas.length;
}

console.log("Promedio de tres notas:", calcularPromedio(8, 9, 10));
console.log("Promedio de dos notas:", calcularPromedio(7, 9));
console.log("Sin notas:", calcularPromedio());

