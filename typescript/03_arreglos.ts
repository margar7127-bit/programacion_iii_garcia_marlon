const numeros: number[] = [1, 2, 3, 4, 5];
console.log(`Arreglo de números: ${numeros}`);

const nombres: Array<string> = ["Juan", "María", "Pedro"];
console.log(`Arreglo de nombres: ${nombres}`);

const booleanos: boolean[] = [true, false, true];
console.log(`Arreglo de booleanos: ${booleanos}`);

// Accediendo a elementos del arreglo
console.log(`Primer número: `,numeros[0]);
console.log(`Segundo nombre: `,nombres[1]);
console.log(`Tercer valor booleano: `,booleanos[2]);

// Modificando elementos del arreglo
numeros[2] = 10;
console.log(`Arreglo de números modificado: ${numeros}`);

//incluir un nuevo elemento al arreglo

nombres.push("Ana");
console.log(`Arreglo de nombres modificado: ${nombres}`);

// Eliminar un elemento del arreglo
booleanos.pop();
console.log(`Arreglo de booleanos modificado: ${booleanos}`);

//longitud del arreglo
console.log(`Longitud del arreglo de números: ${numeros.length}`);
console.log(`Longitud del arreglo de nombres: ${nombres.length}`);
console.log(`Longitud del arreglo de booleanos: ${booleanos.length}`);

type Producto = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
};

const catalogo: Array<Producto> = [
    { id: 1, nombre: "Camiseta", precio: 19.99, disponible: true },
    { id: 2, nombre: "Pantalón", precio: 29.99, disponible: false },
    { id: 3, nombre: "Zapatos", precio: 49.99, disponible: true },
];

const producto1: Producto = { id: 4, nombre: "Monitor", precio: 500, disponible: true };
console.log(`Producto 1: `, producto1);

const producto2: Producto = { id: 5, nombre: "Teclado", precio: 79.99, disponible: true };
console.log(`Producto 2: `, producto2);

const producto3: Producto = { id: 6, nombre: "Ratón", precio: 29.99, disponible: false };
console.log(`Producto 3: `, producto3);

const productos: Producto[]= [producto1, producto2, producto3];
console.log(`Arreglo de productos: `, productos);


console.log(`Catálogo de productos: `, catalogo);

// Accediendo a un producto específico
if (catalogo.length > 0) {
    console.log("Nombre del primer producto del catálogo: ", catalogo[0].nombre);
    console.log("Precio del segundo producto del catálogo: ", catalogo[1].precio);
    console.log("Disponibilidad del tercer producto del catálogo: ", catalogo[2].disponible); 
} else {
    console.log("El catálogo de productos está vacío.");
} 

// Filtrando productos disponibles
const productosDisponibles: Producto[] = catalogo.filter(producto => producto.disponible);
console.log(`Productos disponibles: `, productosDisponibles);

//Mapeando productos para obtener solo los nombres
const nombresProductos: string[] = catalogo.map(producto => producto.nombre);
console.log(`Nombres de los productos: `, nombresProductos);
