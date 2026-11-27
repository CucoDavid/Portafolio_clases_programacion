function invertir<T>(elementos: T[]): T[] {
    return [...elementos].reverse();
}

const codigosDespacho: string[] = ["DSP-A12", "DSP-B24", "DSP-C36"];
const montosFactura: number[] = [125.5, 80, 310.75];

const codigosInvertidos = invertir(codigosDespacho);
const montosInvertidos = invertir(montosFactura);

console.log("Códigos originales:", codigosDespacho);
console.log("Códigos invertidos:", codigosInvertidos);
console.log("Montos originales:", montosFactura);
console.log("Montos invertidos:", montosInvertidos);