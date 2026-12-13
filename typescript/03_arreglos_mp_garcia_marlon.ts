const pedidosPorMesa: number[] = [1, 2, 3, 4, 5];
console.log(`Pedidos por mesa: ${pedidosPorMesa}`);

const meseros: Array<string> = ["Carlos", "María", "Andrés"];
console.log(`Arreglo de meseros: ${meseros}`);

const mesasOcupadas: boolean[] = [true, false, true];
console.log(`Arreglo de mesas ocupadas: ${mesasOcupadas}`);

// Accediendo a elementos del arreglo
console.log(`Pedidos de la primera mesa: `,pedidosPorMesa[0]);
console.log(`Segundo mesero: `,meseros[1]);
console.log(`Tercera mesa ocupada: `,mesasOcupadas[2]);

// Modificando elementos del arreglo
pedidosPorMesa[2] = 10;
console.log(`Pedidos por mesa modificado: ${pedidosPorMesa}`);

//incluir un nuevo elemento al arreglo

meseros.push("Lucía");
console.log(`Arreglo de meseros modificado: ${meseros}`);

// Eliminar un elemento del arreglo
mesasOcupadas.pop();
console.log(`Arreglo de mesas ocupadas modificado: ${mesasOcupadas}`);

//longitud del arreglo
console.log(`Longitud del arreglo de pedidos por mesa: ${pedidosPorMesa.length}`);
console.log(`Longitud del arreglo de meseros: ${meseros.length}`);
console.log(`Longitud del arreglo de mesas ocupadas: ${mesasOcupadas.length}`);

type Plato = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
};

const catalogo: Array<Plato> = [
    { id: 1, nombre: "Encebollado", precio: 6.00, disponible: true },
    { id: 2, nombre: "Locro de papa", precio: 4.50, disponible: false },
    { id: 3, nombre: "Hornado", precio: 8.50, disponible: true },
];

const plato1: Plato = { id: 4, nombre: "Fritada", precio: 7.50, disponible: true };
console.log(`Plato 1: `, plato1);

const plato2: Plato = { id: 5, nombre: "Ceviche", precio: 9.00, disponible: true };
console.log(`Plato 2: `, plato2);

const plato3: Plato = { id: 6, nombre: "Helado de paila", precio: 3.00, disponible: false };
console.log(`Plato 3: `, plato3);

const platos: Plato[]= [plato1, plato2, plato3];
console.log(`Arreglo de platos: `, platos);


console.log(`Catálogo de platos: `, catalogo);

// Accediendo a un plato específico
if (catalogo.length > 0) {
    console.log("Nombre del primer plato del catálogo: ", catalogo[0].nombre);
    console.log("Precio del segundo plato del catálogo: ", catalogo[1].precio);
    console.log("Disponibilidad del tercer plato del catálogo: ", catalogo[2].disponible);
} else {
    console.log("El catálogo de platos está vacío.");
}

// Filtrando platos disponibles
const platosDisponibles: Plato[] = catalogo.filter(plato => plato.disponible);
console.log(`Platos disponibles: `, platosDisponibles);

//Mapeando platos para obtener solo los nombres
const nombresPlatos: string[] = catalogo.map(plato => plato.nombre);
console.log(`Nombres de los platos: `, nombresPlatos);
