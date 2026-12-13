function calcularConsumoGas(consumoHora: number, horas: number): number {
    return consumoHora * horas;
}

const consumoEstufa: number = 150;
const horasServicio: number = 2.5; // en horas
const consumoTotal: number = calcularConsumoGas(consumoEstufa, horasServicio);
console.log(`Consumo total de gas de la estufa: ${consumoTotal} litros`); // Consumo total de gas de la estufa: 375 litros

function calcularGananciaNeta(ventaBruta: number, margen: number, gastos: number): number {
    return ventaBruta * margen - gastos;
}

const ventaBruta: number = 200;
const margen: number = 0.85; // 85% de margen
const gastos: number = 10; // gastos en dólares
const gananciaNeta: number = calcularGananciaNeta(ventaBruta, margen, gastos);
console.log(`Ganancia neta del turno: ${gananciaNeta} dólares`); // Ganancia neta del turno: 160 dólares

function puedeAbrirCocina(inventario: number, consumo:number, reserva:number, temperatura: number, margenTecnico: number): boolean {
    const inventarioDisponible: number = inventario - consumo;
    return inventarioDisponible >= reserva && temperatura <= 100 + margenTecnico;
}
const autorizado: boolean = puedeAbrirCocina(7000, 3000, 1000, 90, 5);
console.log(`¿Puede abrir la cocina? ${autorizado ? "Sí" : "No"}`); // ¿Puede abrir la cocina? Sí

function calcularBalanceDiario(ingresosHora: number, gastosHora: number, desperdicios: number):
{ balancePorHora: number, balanceTotal: number, superavit: boolean, observacion: string }
   {
        const horasAtencion: number = 12; // horas de atención al día
        const balancePorHoraCalculado: number = ingresosHora - gastosHora - desperdicios;
        const balanceTotal: number = balancePorHoraCalculado * horasAtencion; // Balance total en un día
        const superavit: boolean = balanceTotal > 0;
        return { balancePorHora: balancePorHoraCalculado, balanceTotal, superavit, observacion: superavit ? "Ganancia suficiente" : "Déficit en el día" };
    }
    const balance = calcularBalanceDiario(1000, 800, 24);
    console.log(balance);
    console.log(`Balance por hora: $${balance.balancePorHora}, Balance total: $${balance.balanceTotal}, ¿Superávit?: ${balance.superavit ? "Sí" : "No"}`); // Balance por hora: $176, Balance total: $2112, ¿Superávit?: Sí

interface EstadoCocina {
    inventario: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    margenTecnico: number;
}

function evaluarEstadoCocina(estado: EstadoCocina): string {
    const { inventario, consumo, reserva, temperatura, margenTecnico } = estado;
    const listaParaServir: boolean = inventario - consumo >= reserva && temperatura <= 100 + margenTecnico;

    if (listaParaServir) {
        return "Cocina segura y lista para el servicio.";
    } else {
        return "Cocina no está lista para el servicio.";
    }
}

const estadoActual: EstadoCocina = {
    inventario: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    margenTecnico: 5
};

const mensajeEstado = evaluarEstadoCocina(estadoActual);
console.log(`Resultado de la evaluación del estado de la cocina: ${mensajeEstado}`); // Resultado de la evaluación del estado de la cocina: Cocina segura y lista para el servicio.

let inventarioCocina : number = 7000;
let inventarioBodega : number = 2500;
let capacidadMaxima : number = 10000;
let reservaBodega : number = 1000;

function reabastecerCocina(cantidadSolicitada: number) : string {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        return "Cantidad solicitada inválida. Debe ser un número entero positivo.";
    }else{
        const espacioDisponible: number = capacidadMaxima - inventarioCocina;
        if (cantidadSolicitada > espacioDisponible) {
            return `No se puede reabastecer ${cantidadSolicitada} kg. Solo hay espacio para ${espacioDisponible} kg.`;
        } else if (inventarioBodega - cantidadSolicitada < reservaBodega) {
            return `No se puede reabastecer ${cantidadSolicitada} kg. La bodega solo puede entregar ${inventarioBodega - reservaBodega} kg sin comprometer su reserva.`;
        } else {
            inventarioCocina += cantidadSolicitada;
            inventarioBodega -= cantidadSolicitada;
            return `Reabastecimiento exitoso de ${cantidadSolicitada} kg. Inventario de la cocina: ${inventarioCocina} kg, Inventario restante en la bodega: ${inventarioBodega} kg.`;
        }
    }
}

console.log(reabastecerCocina(2000)); // No se puede reabastecer 2000 kg. La bodega solo puede entregar 1500 kg sin comprometer su reserva.
console.log(reabastecerCocina(4000)); // No se puede reabastecer 4000 kg. Solo hay espacio para 3000 kg.
console.log(reabastecerCocina(1500)); // Reabastecimiento exitoso de 1500 kg. Inventario de la cocina: 8500 kg, Inventario restante en la bodega: 1000 kg.
console.log(reabastecerCocina(0));    // Cantidad solicitada inválida. Debe ser un número entero positivo.

console.table({ inventarioCocina, inventarioBodega });


function calcularPrecioFinal (precioBase: number, descuento: number, recargo?: number): number{
    let precioFinal: number = precioBase * descuento;
    if(recargo){
        precioFinal *= recargo;
    }
    return precioFinal;
}

const precioBase: number = 200;
const descuento1: number = 0.85;
const precioConRecargo: number = calcularPrecioFinal(precioBase, descuento1, 1.5);
console.log(`Precio final con recargo de fin de semana: ${precioConRecargo} dólares`); // Precio final con recargo de fin de semana: 255 dólares
const precioSinRecargo: number = calcularPrecioFinal(precioBase, descuento1);
console.log(`Precio final sin recargo: ${precioSinRecargo} dólares`); // Precio final sin recargo: 170 dólares

function calcularPlatosPosibles( ingredienteDisponible:number, gramosPorPlato: number=200, reserva: number=2500): number {
    const ingredienteUtilizable : number = Math.max(0, ingredienteDisponible - reserva);
    return Math.floor(ingredienteUtilizable / gramosPorPlato);
}

const ingredienteDisponible: number = 7000;
const platosPosibles: number = calcularPlatosPosibles(ingredienteDisponible);
console.log(`Platos que se pueden preparar: ${platosPosibles}`); // Platos que se pueden preparar: 22
const platosPosiblesConParametros: number = calcularPlatosPosibles(ingredienteDisponible, 250, 2000);
console.log(`Platos que se pueden preparar con parámetros personalizados: ${platosPosiblesConParametros}`); // Platos que se pueden preparar con parámetros personalizados: 20
