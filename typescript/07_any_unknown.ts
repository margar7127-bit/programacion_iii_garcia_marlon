let lecturaSensor: any = "8500";
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;


let lecturaSensor2: any = "8500";
lecturaSensor2 = 8500;

let recargaEnergia: number = 1500;
const energiaTotal = lecturaSensor2 + recargaEnergia;
console.log(`Energia total: ${energiaTotal}`); //Energia total: 10000

const lecturaSensor3: unknown = "8500";
if (typeof lecturaSensor3 === "string") {
    const energiaTotal2 = parseInt(lecturaSensor3) + recargaEnergia;
    console.log(`Energia total 2: ${energiaTotal2}`); //Energia total 2: 10000
}else {
    console.log("La lectura del sensor no es un string");
}

function emergenciaReactor(mensaje: string): never{
    throw new Error (mensaje);
}

const temperatura: number = 1200;
const limiteCritico: number = 1000;
if (temperatura > limiteCritico) {
    emergenciaReactor("¡Alerta! La temperatura del reactor ha superado el límite crítico.");
}

console.log("El programa continúa ejecutándose después de la emergencia del reactor.");