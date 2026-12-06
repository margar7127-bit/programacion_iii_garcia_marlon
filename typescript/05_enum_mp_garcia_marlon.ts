console.log(`Tipos de datos en TypeScript: Enumeraciones (Enums)`);

enum CategoriaPlato {
    Sopa = "Sopa",
    PlatoFuerte = "Plato fuerte",
    Postre = "Postre"
}

const categoriaFavorita: CategoriaPlato = CategoriaPlato.Sopa;
console.log(`Categoría favorita: ${categoriaFavorita}`);

enum EstadoPedido {
    Pendiente = 1,
    EnPreparacion,
    Servido
}

const estadoActual: EstadoPedido = EstadoPedido.EnPreparacion;
console.log(`Estado actual del pedido: ${estadoActual}`);

console.log("Uniones en typescript: ");
type IdPedido = number | string;

const id1: IdPedido = 123;
console.log(`ID 1: ${id1}`);

const id2: IdPedido = "PED-123";
console.log(`ID 2: ${id2}`);

type ResultadoPago = "exitoso" | "fallido";

const resultado1: ResultadoPago = "exitoso";
console.log(`Resultado 1: ${resultado1}`);

console.log("Uniones de literal types en TypeScript: ");
type Zona = "Salón" | "Terraza" | "Barra" | "Domicilio";

const zona1: Zona = "Salón";
console.log(`Zona 1: ${zona1}`);

const zona2: Zona = "Terraza";
console.log(`Zona 2: ${zona2}`);

type NumeroMesa = 1 | 2 | 3 | 4 | 5 | 6;
const mesaAsignada: NumeroMesa = 4;
console.log(`Mesa asignada: ${mesaAsignada}`);
