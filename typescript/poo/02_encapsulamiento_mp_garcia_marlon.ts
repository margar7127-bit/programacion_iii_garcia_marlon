class DespensaCocina {
    private inventario: number;
    private capacidadMaxima: number;

    constructor(inventario: number, capacidadMaxima: number) {
        if (
            !Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(inventario) ||
            inventario < 0 ||
            inventario > capacidadMaxima
        ) {
            throw new Error('Configuración de la despensa inválida');
        }
        this.capacidadMaxima = capacidadMaxima;
        this.inventario = inventario;
    }

    obtenerInventario(): number {
        return this.inventario;
    }

    reabastecer(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a reabastecer debe ser mayor a 0');
        }
        if (this.inventario + cantidad > this.capacidadMaxima) {
            throw new Error('Capacidad máxima de la despensa superada');
        }
        this.inventario += cantidad;
    }

    consumir(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a consumir debe ser mayor a 0');
        }
        if (cantidad > this.inventario) {
            throw new Error('Inventario insuficiente');
        }
        this.inventario -= cantidad;
    }
}

const despensa = new DespensaCocina(10000, 15000);

// despensa.inventario = 99999; // Error de TypeScript: 'inventario' es una propiedad privada

try {
    despensa.reabastecer(3000);
    despensa.consumir(4000);
    console.log(`Inventario actual de la despensa: ${despensa.obtenerInventario()} kg`);
} catch (error) {
    if (error instanceof Error) {
        console.error('Error:', error.message);
    }
}
