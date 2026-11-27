function primerElemento<T>(coleccion: T[]): T | undefined {
    return coleccion[0];
}

const nombres: string[] = ["Ana", "Luis", "Marta"];
const tickets: number[] = [101, 102, 103];

const primerNombre: string | undefined = primerElemento(nombres);
const primerTicket: number | undefined = primerElemento(tickets);

console.log(primerNombre); // Ana
console.log(primerTicket); // 101