console.log("Iniciando sistema de pedidos...");
try{
    const lectura = '{"Pedido": }';
    const datos = JSON.parse(lectura);
    console.log('Datos leidos correctamente:', datos);
}catch(error){
    console.error('Error al leer los datos:', error);
}finally{
    console.log("Finalizando sistema de pedidos...");
}
console.log("Sistema de pedidos finalizado.");

function calcularInventarioRestante (inventario: number, consumo: number, reserva:number): number {
    if (consumo>inventario) {
        throw new Error("El consumo no puede ser mayor que el inventario disponible.");
    }
    return inventario - consumo - reserva;
}

try {
    const inventarioRestante = calcularInventarioRestante(7000, 13000, 1000);
    console.log(`Inventario restante: ${inventarioRestante} kg`);
} catch (error) {
    console.error('Error al calcular el inventario restante:', error);
}
