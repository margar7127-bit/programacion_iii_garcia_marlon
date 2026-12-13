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

let energiaMazinger : number = 7000;
let energiaInstituto : number = 5000;
let capacidadMaxima : number = 10000;
let reservaInstituto : number = 1000;

function recargarMazinger(cantidadSolicitada: number) : string {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        return "Cantidad solicitada inválida. Debe ser un número entero positivo.";
    }else{
        const espacioDisponible: number = capacidadMaxima - energiaMazinger;
        if (cantidadSolicitada > espacioDisponible) {
            return `No se puede recargar ${cantidadSolicitada} kWh. Solo hay espacio para ${espacioDisponible} kWh.`;
        } else if (energiaInstituto - cantidadSolicitada < reservaInstituto) {
            return `No se puede recargar ${cantidadSolicitada} kWh. El instituto solo puede proporcionar ${energiaInstituto - reservaInstituto} kWh sin comprometer su reserva.`;
        } else {
            energiaMazinger += cantidadSolicitada;
            energiaInstituto -= cantidadSolicitada;
            return `Recarga exitosa de ${cantidadSolicitada} kWh. Energía actual de Mazinger: ${energiaMazinger} kWh, Energía restante en el instituto: ${energiaInstituto} kWh.`;
            
        } 
    console.log(`Energía actual de Mazinger: ${energiaMazinger} kWh, Energía restante en el instituto: ${energiaInstituto} kWh.`);
    }
       
} 

recargarMazinger(2000); // Recarga exitosa de 2000 kWh. Energía actual de Mazinger: 9000 kWh, Energía restante en el instituto: 3000 kWh.
recargarMazinger(3000); // No se puede recargar 3000 kWh. El instituto solo puede proporcionar 2000 kWh sin comprometer su reserva.

console.table({ energiaMazinger, energiaInstituto });


function calcularPotencia (potenciaBase: number, eficiencia: number, amplificador?: number): number{
    let potenciaFinal: number = potenciaBase* eficiencia;
    if(amplificador){
        potenciaFinal *= amplificador;
    }
    return potenciaFinal;
}

const potenciaBase: number = 200;
const eficiencia1: number = 0.85;
const potenciaConAmplificador: number = calcularPotencia(potenciaBase, eficiencia1, 1.5);
console.log(`Potencia con amplificador: ${potenciaConAmplificador} kW`); // Potencia con amplificador: 255 kW
const potenciaSinAmplificador: number = calcularPotencia(potenciaBase, eficiencia1);
console.log(`Potencia sin amplificador: ${potenciaSinAmplificador} kW`); // Potencia sin amplificador: 170 kW

function calcularDistanciaVuelo( energia:number, velocidad:number, consumoMinuto: number=200, reserva: number=2500): number {
    const energiaUtilizable : number = Math.max(0, energia - reserva);
    const minutoVuelo : number = energiaUtilizable / consumoMinuto;
    const horasVuelo: number = minutoVuelo / 60;
    return horasVuelo * velocidad;
}

const energiaDisponible: number = 7000;
const velocidadVuelo: number = 300;
const distanciaMaxima: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo);
console.log(`Distancia máxima de vuelo: ${distanciaMaxima.toFixed(2)} km`); // Distancia máxima de vuelo: 525.00 km
const distanciaMaximaConParametros: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo, 250, 2000);
console.log(`Distancia máxima de vuelo con parámetros personalizados: ${distanciaMaximaConParametros.toFixed(2)} km`); // Distancia máxima de vuelo con parámetros personalizados: 720.00 km

