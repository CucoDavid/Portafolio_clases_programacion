function registrarContactos(nombre: string, ...telefonos: string[]): void {
    console.log(`Estudiante: ${nombre}`);
    telefonos.forEach((telefono, indice) => {
        console.log(`${indice + 1}. ${telefono}`);
    });
}

registrarContactos("Ana", "7276 6889");
registrarContactos("Luis", "2121 2121", "7276 6889");
registrarContactos("Marta", "2222 3333", "7777 8888", "9999 0000");