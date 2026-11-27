import PromptSync from "prompt-sync";
const prompt = PromptSync();
///para que la condicion funcione, necesita poner 0 en porcentaje para que no calcule nada de porcentajes
function preciobase( precio:number, porcentaje: number): number {
    if (porcentaje <= 0 || porcentaje >= 100) {
        return precio;
    }else {
        return precio - (precio * (porcentaje / 100));
    }
}

let precio: number = parseFloat(prompt("Ingrese el precio del producto: "));
let porcentaje: number = parseFloat(prompt("Ingrese el porcentaje de descuento (0-100): "));
console.log(`El precio base es: ${preciobase(precio, porcentaje).toFixed(2)}`);