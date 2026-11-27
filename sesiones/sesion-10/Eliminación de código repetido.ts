import promptSync from "prompt-sync";

const prompt = promptSync();

function saludo(nombre: string): string {
    return `¡Hola bienvenido al evento de nuestra universidad, 
    ${nombre}!
    Muchas gracias por asistir a este evento, esperamos que disfrute de la experiencia y que pueda aprender mucho de los temas que se van a tratar.
    `;
}


while (true) {
    const respuesta: string = prompt(
        "¿Desea ingresar su nombre? (s/n): "
    );
    if (respuesta !== "s") {
        break;
    }
    const alumno: string = prompt("Ingrese su nombre: ");
    console.log(saludo(alumno));
}


