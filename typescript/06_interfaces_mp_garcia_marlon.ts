type Cliente ={
    nombre: string;
    edad: number;
    email: string;
    activo: boolean;
}

const cliente1: Cliente = {
    nombre: "Laura Gómez",
    edad: 30,
    email: "laura.gomez@example.com",
    activo: true
};
console.log(`Cliente 1: ${cliente1.nombre}, Edad :${cliente1.edad} , Email: ${cliente1.email}, Activo: ${cliente1.activo}`);


interface Plato {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const plato1: Plato = {
    id: 1,
    nombre: "Encebollado",
    precio: 6.00,
    disponible: true
};
console.log(`Plato 1: ${plato1.nombre}, Precio :${plato1.precio} , Disponible: ${plato1.disponible}`);

const plato2: Plato = {
    id: 2,
    nombre: "Hornado",
    precio: 8.50,
    disponible: false
};
console.log(`Plato 2: ${plato2.nombre}, Precio :${plato2.precio} , Disponible: ${plato2.disponible}`);

const platos: Array<Plato> = [plato1, plato2];
console.log(`Arreglo de platos: `);
platos.forEach((plato) => {
    console.log(`ID: ${plato.id}, Nombre: ${plato.nombre}, Precio: ${plato.precio}, Disponible: ${plato.disponible}`);
});
