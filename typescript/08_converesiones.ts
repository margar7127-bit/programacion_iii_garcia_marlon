const energiaRecibida = "8500";
const recargaEnergia: number = 1500;

const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log(`Energia total: ${energiaTotal}`); //Energia total: 10000

const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`Energia total 2: ${energiaTotal2}`); //Energia total 2: 10000

const energiaTotal3 = Number(energiaRecibida) + recargaEnergia;
console.log(`Energia total 3: ${energiaTotal3}`); //Energia total 3: 10000

//conversion de numero a string
const energiaTotalString = energiaTotal.toString();
console.log(`Energia total string: ${energiaTotalString}`); //Energia total string: 10000

const energiaTotalString2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`Energia total float: ${energiaTotalFloat}`); //Energia total float: 255.7