const esNumeroPar = (numero: number): boolean => numero % 2 === 0;

const numerosLista: number[] = [1, 2, 5, 8];

numerosLista.forEach((numero) => {
    const equipo = esNumeroPar(numero) ? "par" : "impar";
    console.log(`El número de lista ${numero} es ${equipo}; forma el equipo ${equipo}.`);
});
///Este ejercicio lo hice ya cuando sabia los arreglos jajaja