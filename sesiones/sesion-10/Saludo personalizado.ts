function bienvenida(nombre: string): void {
    console.log(`
        Bienvenido a la universidad de oriente, ${nombre}.
        Esperamos que disfrute de su experiencia y que pueda aprender mucho de los temas que se van a tratar.
        `);
}

const nombreAlumno: string = "Cuco Victus";
const nombreAlumno2: string = "Juan Perez";
bienvenida(nombreAlumno);
bienvenida(nombreAlumno2);