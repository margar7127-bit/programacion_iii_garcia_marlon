abstract class MetodoCoccion{
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ){

    }
    abstract cocinarPlatos(horas: number): number;
    abstract calcularCosto(horas: number): number;

    mostrarInformacion(): void{
        console.log(`Método de cocción: ${this.nombre}`)
        console.log(`Capacidad: ${this.capacidad} platos`)
        console.log(`Eficiencia: ${this.eficiencia}%`)
    }
}

class HornoDeLena extends MetodoCoccion{
    override cocinarPlatos(horas : number):number{
        return horas * 50;
    }
    override calcularCosto(horas: number): number {
        return horas * 10;
    }
}

class EstufaDeGas extends MetodoCoccion{
    override cocinarPlatos(horas : number):number{
        return horas * 20;
    }
    override calcularCosto(horas: number): number {
        return horas * 5;
    }
}

const horno = new HornoDeLena("Horno de Leña", 120, 90)
const estufa = new EstufaDeGas("Estufa de Gas", 40, 75)

console.log(`Platos del horno en 5 horas: ${horno.cocinarPlatos(5)}`);
console.log(`Costo del horno en 5 horas: $${horno.calcularCosto(5)}`);
horno.mostrarInformacion();

console.log(`Platos de la estufa en 5 horas: ${estufa.cocinarPlatos(5)}`);
console.log(`Costo de la estufa en 5 horas: $${estufa.calcularCosto(5)}`);
estufa.mostrarInformacion()
