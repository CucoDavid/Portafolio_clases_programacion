function sum(a: number[]): number {
    let total = 0;

    for (const numero of a) {
        total += numero;
    }

    return total;
}

function sumo(...numeros: number[]): number {
    let total = 0;
    for (const numero of numeros) {
        total += numero;
    }
    return total;
}

const valores = [1, 2, 3, 4, 5, 6, 7];

// sum recibe un arreglo, por eso se invoca pasando los valores entre corchetes.
console.log(sum([1, 2, 3, 4, 5, 6, 7]));

// sumo usa rest, por eso recibe los números como argumentos separados.
console.log(sumo(1, 2, 3, 4, 5, 6, 7));

// ... propaga el arreglo y entrega sus elementos como argumentos separados a sumo.
console.log(sumo(...valores));