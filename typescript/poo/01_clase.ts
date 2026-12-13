class Robot {
    nombre : string;
    energia : number;
    constructor(nombre: string, energia:number){
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void{
        if(consumo > this.energia){
            throw new Error ('El consumo no puede ser mayor que la energía disponible.');
        }
        this.energia -= consumo+reserva;
        console.log(`${this.nombre} ha atacado. Energía restante: ${this.energia} kWh`);
    }
}

const mazinger = new Robot('Mazinger Z', 7000);
const afrodita  = new Robot('Afrodita A', 5000);
const greatMazinger = new Robot('Great Mazinger', 10000);

console.log( 'Nombre del robot: ', mazinger.nombre);
console.log( 'Energía del robot: ', mazinger.energia);

mazinger.atacar(3000, 1000); // Mazinger Z ha atacado. Energía restante: 3000 kWh

class  BestiaMecanica {
   nombre : string;
    energia : number;
    temperatura: number;
    piloto?: string | null
    constructor (
        nombre : string,
        energia: number = 40,
        temperatura: number = 40,
        piloto?: string
    ){
        this.nombre = nombre;
        this.energia = energia;
        this.temperatura = temperatura;
        this.piloto = piloto ?? null
    }
    puedeAtacar(): void{
        if (this.energia >88 && this.temperatura < 50){
            console.log ("Preparado para atacar")
        }
    }
    obtenerPiloto(): string{
        return this.piloto ?? "Sin piloto asignado";
    }
}


const bestia1:BestiaMecanica = new BestiaMecanica("K-78", 100, 40);
bestia1.puedeAtacar();
const bestia2:BestiaMecanica = new BestiaMecanica("M-23", 40, 46)
bestia2.puedeAtacar();

