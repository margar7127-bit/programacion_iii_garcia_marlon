type Coordenadas = [number, number];
const ubicacionMesa: Coordenadas = [10, 20];
console.log(`Ubicación de la mesa en el plano: `, ubicacionMesa);

const otraUbicacion: Coordenadas = [30, 40];
console.log(`Otra ubicación: `, otraUbicacion);

// Accediendo a elementos de la tupla
console.log(`X: `, ubicacionMesa[0]);
console.log(`Y: `, ubicacionMesa[1]);

//modificando elementos de la tupla
ubicacionMesa[0] = 15;
ubicacionMesa[1] = 25;
console.log(`Ubicación modificada: `, ubicacionMesa);

//longitud de la tupla
console.log(`Longitud de la tupla: `, ubicacionMesa.length);

type RGB = [number, number, number];
const colorMantel: RGB = [180, 83, 9];
console.log(`Color RGB del mantel: `, colorMantel);

// Accediendo a elementos de la tupla
console.log(`Rojo: `, colorMantel[0]);
console.log(`Verde: `, colorMantel[1]);
console.log(`Azul: `, colorMantel[2]);

const a : [string, number] = ["Encebollado", 6];
console.log("Tupla a: ", a);

//accediendo a elementos de la tupla
console.log("Plato: ", a[0]);
console.log("Precio: ", a[1]);

// Modificando elementos de la tupla
a[0] = "Locro de papa";
a[1] = 4.5;
console.log("Tupla a modificada: ", a);

const totalCuenta: number = 60;
const comensales: number = 4;

const divisionResultado: [number, string] = comensales===0 ? [0, "Error: División por cero"] : [totalCuenta / comensales, "División exitosa"];
console.log(`Valor por comensal: `, divisionResultado[0]);
console.log(`Mensaje: `, divisionResultado[1]);
const [resultado, mensaje] = divisionResultado;
if(mensaje === "División exitosa") {
    console.log(`Valor por comensal: `, resultado);
}
console.log("Valor por comensal: ", divisionResultado[0]);
