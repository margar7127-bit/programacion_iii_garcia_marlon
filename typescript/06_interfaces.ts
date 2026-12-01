type Perfil ={
    nombre: string;
    edad: number;
    email: string;
    activo: boolean;
}

const perfil1: Perfil = {
    nombre: "Juan",
    edad: 30,
    email: "juan.perez@example.com",
    activo: true
};
console.log(`Perfil 1: ${perfil1.nombre}, Edad :${perfil1.edad} , Email: ${perfil1.email}, Activo: ${perfil1.activo}`);


interface Producto {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const producto1: Producto = {
    id: 1,
    nombre: "Monitor",
    precio: 60.99,
    disponible: true
};
console.log(`Producto 1: ${producto1.nombre}, Precio :${producto1.precio} , Disponible: ${producto1.disponible}`);

const producto2: Producto = {
    id: 2,
    nombre: "Teclado",
    precio: 30.99,
    disponible: false
};
console.log(`Producto 2: ${producto2.nombre}, Precio :${producto2.precio} , Disponible: ${producto2.disponible}`);

const productos: Array<Producto> = [producto1, producto2];
console.log(`Arreglo de productos: `);
productos.forEach((producto) => {
    console.log(`ID: ${producto.id}, Nombre: ${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});