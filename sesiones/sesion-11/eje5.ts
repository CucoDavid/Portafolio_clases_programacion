function buscarCursos(texto: string, maxResultados: number = 5): void {
    console.log(
        `Buscando cursos relacionados con "${texto}". Se pueden presentar hasta ${maxResultados} resultados.`
    );
}

buscarCursos("programación");
buscarCursos("matemáticas", 3);