console.log(`Tipos de datos en TypeScript: Enumeraciones (Enums)`);

enum Color {
    Rojo = "Rojo",
    Verde = "Verde",
    Azul = "Azul"
}

const colorFavorito: Color = Color.Verde;
console.log(`Color favorito: ${colorFavorito}`);

enum Estado {
    Activo = 1,
    Inactivo,
    Pendiente
}

const estadoActual: Estado = Estado.Activo;
console.log(`Estado actual: ${estadoActual}`);

console.log("Uniones en typescript: ");
type ID = number | string;

const id1: ID = 123;
console.log(`ID 1: ${id1}`);

const id2: ID = "abc123";
console.log(`ID 2: ${id2}`);

type ResultadoOperacion = "exitoso" | "fallido";

const resultado1: ResultadoOperacion = "exitoso";
console.log(`Resultado 1: ${resultado1}`);

console.log("Uniones de literal types en TypeScript: ");
type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Dirección 1: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Dirección 2: ${direccion2}`);

type Dado = 1 | 2 | 3 | 4 | 5 | 6;
const tirada: Dado = 4;
console.log(`Tirada de dado: ${tirada}`);