class Cocinero {
    constructor(
        public nombre: string,
        protected ingredientes: number
    ) {}

    obtenerIngredientes(): number {
        return this.ingredientes;
    }

    recibirIngredientes(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de ingredientes inválida");
        }
        this.ingredientes += cantidad;
    }

    usarIngredientes(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Consumo inválido");
        }
        if (cantidad > this.ingredientes) {
            throw new Error("Ingredientes insuficientes");
        }
        this.ingredientes -= cantidad;
    }
}

class ChefEjecutivo extends Cocinero {
    constructor(ingredientes: number) {
        super("Chef Carlos", ingredientes);
    }

    prepararHornado(): number {
        const consumo = 3200;
        this.usarIngredientes(consumo);
        return 80;
    }

    prepararEncebollado(): number {
        this.usarIngredientes(1000);
        return 45;
    }
}

class JefaDePostres extends Cocinero {
    constructor(ingredientes: number) {
        super("Jefa María", ingredientes);
    }

    prepararHeladoDePaila(): number {
        this.usarIngredientes(1500);
        return 85;
    }
}

const chef = new ChefEjecutivo(15000);
const jefaPostres = new JefaDePostres(8000);

console.log(`Ingresos por hornado: $${chef.prepararHornado()}`);
console.log(`Ingresos por helado de paila: $${jefaPostres.prepararHeladoDePaila()}`);
console.log(`Ingredientes restantes de ${chef.nombre}: ${chef.obtenerIngredientes()} g`);
console.log(`Ingredientes restantes de ${jefaPostres.nombre}: ${jefaPostres.obtenerIngredientes()} g`);
