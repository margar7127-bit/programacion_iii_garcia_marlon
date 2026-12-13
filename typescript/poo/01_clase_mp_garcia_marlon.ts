class Cocina {
    nombre : string;
    inventario : number;
    constructor(nombre: string, inventario:number){
        this.nombre = nombre;
        this.inventario = inventario;
    }

    preparar(consumo: number, reserva: number): void{
        if(consumo > this.inventario){
            throw new Error ('El consumo no puede ser mayor que el inventario disponible.');
        }
        this.inventario -= consumo+reserva;
        console.log(`${this.nombre} ha preparado el pedido. Inventario restante: ${this.inventario} kg`);
    }
}

const cocinaPrincipal = new Cocina('Cocina Principal', 7000);
const cocinaTerraza  = new Cocina('Cocina de la Terraza', 5000);
const cocinaBarra = new Cocina('Barra y Postres', 10000);

console.log( 'Nombre de la cocina: ', cocinaPrincipal.nombre);
console.log( 'Inventario de la cocina: ', cocinaPrincipal.inventario);

cocinaPrincipal.preparar(3000, 1000); // Cocina Principal ha preparado el pedido. Inventario restante: 3000 kg
