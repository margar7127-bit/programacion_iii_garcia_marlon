const pedidosSalon : number = 80;
const pedidosDomicilio: number = 60;
const pedidosBarra: number = 70;

const nivelDemanda: number = pedidosSalon + pedidosDomicilio + pedidosBarra;

let clasificacion: "Baja" | "Media" | "Alta"| "Crítica";

if (nivelDemanda < 100) {
    clasificacion = "Baja";
} else if (nivelDemanda >= 100 && nivelDemanda < 200) {
    clasificacion = "Media";
} else if (nivelDemanda >= 200 && nivelDemanda < 300) {
    clasificacion = "Alta";
} else {
    clasificacion = "Crítica";
}

console.log(`Nivel de demanda: ${nivelDemanda}, Clasificación: ${clasificacion}`);

const inventario: number = 70;
const consumoDia: number = 30;
const reservaMinima: number = 10;

const estadoInventario: string = inventario - consumoDia >= reservaMinima ? "Inventario suficiente" : "Alerta de inventario bajo";
console.log(`Estado del inventario: ${estadoInventario}`);

const ventasCaja: number| null = null;
const ventasPromedio: number = 1500;

const ventasEstimadas: number = ventasCaja ?? ventasPromedio;
console.log(`Ventas estimadas: ${ventasEstimadas}`);
