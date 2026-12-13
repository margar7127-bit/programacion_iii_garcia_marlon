const tiemposPreparacion: number[] = [15, -1, 22, 0, 45, 50, 70, -5, 30];

let pedidosDemorados: number = 0;
let pedidosATiempo: number = 0;
let registrosInvalidos: number = 0;

for (const minutos of tiemposPreparacion) {
    if (minutos < 0) {
        registrosInvalidos++;
        console.log(`Registro inválido: ${minutos}`);
    } else if (minutos <= 40) {
        pedidosATiempo++;
        console.log(`Pedido a tiempo: ${minutos} minutos`);
    } else {
        pedidosDemorados++;
        console.log(`Pedido demorado: ${minutos} minutos`);
    }
}

console.log(`Total de pedidos demorados: ${pedidosDemorados}`);
console.log(`Total de pedidos a tiempo: ${pedidosATiempo}`);
console.log(`Total de registros inválidos: ${registrosInvalidos}`);
