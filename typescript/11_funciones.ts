function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150;
const tiempoVuelo: number = 2.5; // en horas
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`Consumo total del motor: ${consumoTotal} kWh`); // Consumo total del motor: 375 kWh

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200;
const eficiencia: number = 0.85; // 85% de eficiencia
const perdidas: number = 10; // pérdidas en kW
const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`Potencia efectiva del sistema: ${potenciaEfectiva} kW`); // Potencia efectiva del sistema: 160 kW

function puedeAtacar(energia: number, consumo:number, resreva:number, temperatura: number, incrementoTecnico: number): boolean {
    const energiaDisponible: number = energia - consumo;
    return energiaDisponible >= resreva && temperatura <= 100 + incrementoTecnico;
}
const autorizado: boolean = puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿Puede atacar? ${autorizado ? "Sí" : "No"}`); // ¿Puede atacar? Sí

function calcularBalanceEnergetico(produccion: number, consumo: number, perdidas: number): 
{ balancePorHora: number, balanceTotal: number, superavit: boolean, observacion: string } 
   {
        const balancePorHoraCalculado: number = produccion - consumo - perdidas;
        const balanceTotal: number = balancePorHoraCalculado * 24; // Balance total en un día
        const superavit: boolean = balanceTotal > 0;
        return { balancePorHora: balancePorHoraCalculado, balanceTotal, superavit, observacion: superavit ? "Producción suficiente" : "Déficit energético" };
    }
    const balance = calcularBalanceEnergetico(1000, 800, 24);
    console.log(balance);
    console.log(`Balance por hora: ${balance.balancePorHora} kWh, Balance total: ${balance.balanceTotal} kWh, ¿Superávit?: ${balance.superavit ? "Sí" : "No"}`); // Balance por hora: 176 kWh, Balance total: 4224 kWh, ¿Superávit?: Sí

interface EstadoVuelo {
    energia: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    incrementoTecnico: number;
}

function evaluarEstadoVuelo(estado: EstadoVuelo): string {
    const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
    const puedeAtacar: boolean = energia - consumo >= reserva && temperatura <= 100 + incrementoTecnico;

    if (puedeAtacar) {
        return "Vuelo seguro y listo para atacar.";
    } else {
        return "Vuelo no seguro.";
    }
}

const estadoActual: EstadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const mensajeEstado = evaluarEstadoVuelo(estadoActual);
console.log(`Resultado de la evaluación del estado de vuelo: ${mensajeEstado}`); // Resultado de la evaluación del estado de vuelo: Vuelo seguro y listo para atacar.
