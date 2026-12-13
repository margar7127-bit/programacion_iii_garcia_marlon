const ventaRecibida = "850";
const propina: number = 150;

const totalIngresos = parseInt(ventaRecibida) + propina;
console.log(`Ingresos totales: ${totalIngresos}`); //Ingresos totales: 1000

const totalIngresos2 = +ventaRecibida + propina;
console.log(`Ingresos totales 2: ${totalIngresos2}`); //Ingresos totales 2: 1000

const totalIngresos3 = Number(ventaRecibida) + propina;
console.log(`Ingresos totales 3: ${totalIngresos3}`); //Ingresos totales 3: 1000

//conversion de numero a string
const totalIngresosString = totalIngresos.toString();
console.log(`Ingresos totales string: ${totalIngresosString}`); //Ingresos totales string: 1000

const ventaDecimalString = "25.7";
const totalIngresosFloat = parseFloat(ventaDecimalString) + propina;
console.log(`Ingresos totales float: ${totalIngresosFloat}`); //Ingresos totales float: 175.7
