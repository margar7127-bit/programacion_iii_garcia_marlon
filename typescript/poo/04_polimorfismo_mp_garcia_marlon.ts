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

    prepararPlato(): number{
        this.usarIngredientes(500)
        return 10
    }
}

class ChefEjecutivo extends Cocinero {
    constructor(ingredientes: number) {
        super("Chef Carlos", ingredientes);
    }
    prepararEncebollado(): number {
        this.usarIngredientes(1000);
        return 45;
    }
    override prepararPlato(): number {
        this.usarIngredientes(4000);
        return 70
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
     override prepararPlato(): number {
        this.usarIngredientes(3000);
        return 50
    }
}

const chef = new ChefEjecutivo (15000);
const jefaPostres = new JefaDePostres (8000);
console.log(chef.prepararPlato())
console.log(jefaPostres.prepararPlato())

// Polimorfismo: el mismo método prepararPlato() se comporta distinto según el objeto
const ayudante = new Cocinero("Ayudante Pedro", 3000);
const equipo: Cocinero[] = [chef, jefaPostres, ayudante];

for (const cocinero of equipo) {
    const ingresos = cocinero.prepararPlato();
    console.log(`${cocinero.nombre} preparó un plato y generó $${ingresos}`);
}
