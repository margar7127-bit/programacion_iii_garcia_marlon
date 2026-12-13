let ventaRegistrada: any = "850";
ventaRegistrada = 850;
ventaRegistrada = true;
ventaRegistrada = null;


let ventaRegistrada2: any = "850";
ventaRegistrada2 = 850;

let propinas: number = 150;
const totalIngresos = ventaRegistrada2 + propinas;
console.log(`Ingresos totales: ${totalIngresos}`); //Ingresos totales: 1000

const lecturaCaja: unknown = "850";
if (typeof lecturaCaja === "string") {
    const totalIngresos2 = parseInt(lecturaCaja) + propinas;
    console.log(`Ingresos totales 2: ${totalIngresos2}`); //Ingresos totales 2: 1000
}else {
    console.log("La lectura de la caja no es un string");
}

function emergenciaCocina(mensaje: string): never{
    throw new Error (mensaje);
}

const temperaturaHorno: number = 250;
const limiteCritico: number = 220;
if (temperaturaHorno > limiteCritico) {
    emergenciaCocina("¡Alerta! La temperatura del horno ha superado el límite crítico.");
}

// Esta línea no se ejecuta: la función anterior lanza un error y detiene el programa.
console.log("El programa continúa ejecutándose después de la emergencia del horno.");
