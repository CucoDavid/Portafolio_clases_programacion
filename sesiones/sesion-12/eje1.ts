import promptSync from "prompt-sync";
const prompt = promptSync();

function notafinal(resultado: number, nota: number): number {
    return resultado + nota;
}

let resultado = 0;

while (true) {
    const nota = Number(prompt("Ingrese la nota del estudiante (0-10):"));
    resultado = notafinal(resultado, nota);

    const respuesta = prompt("Desea ingresar otra nota? (si/no):");
    if (respuesta.toLowerCase() === "no") {
        console.log("La suma final de las notas es:", resultado);
        break;
    }
}

