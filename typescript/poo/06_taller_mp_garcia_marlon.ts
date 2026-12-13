const servicios = [
    {
        mesa: "M-01",
        cliente: "Familia Pérez",
        tipo: "almuerzo",
        horas: 3,
        consumo: 80
    },
    {
        mesa: "M-05",
        cliente: "Empresa Andina",
        tipo: "banquete",
        horas: 5,
        consumo: 250
    },
    {
        mesa: "M-02",
        cliente: "Laura Gómez",
        tipo: "cena",
        horas: 2,
        consumo: 45
    },
    {
        mesa: "M-08",
        cliente: "Boda Rodríguez",
        tipo: "banquete",
        horas: 8,
        consumo: 400
    },
    {
        mesa: "M-03",
        cliente: "Pedro Salazar",
        tipo: "cena",
        horas: 2,
        consumo: 60
    }
];

class ServicioMesa{
    public mesa: string;
    public cliente: string;
    public tipo: string;
    public horas: number;
    public consumo: number;

    constructor(
        mesa: string,
        cliente: string,
        tipo: string,
        horas: number,
        consumo: number
    ){
        this.mesa = mesa;
        this.cliente = cliente;
        this.tipo = tipo;
        this.horas = horas;
        this.consumo = consumo
    }

    calcularCostoServicio(): number{
        let tarifa : number = 0;
        switch(this.tipo){
            case "almuerzo":
                tarifa = 10;
                break;
            case "cena":
                tarifa = 15;
                break;
            case "banquete":
                tarifa = 30;
                break;
            default:
                throw new Error("servicio no válido")
        }
        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.consumo + this.calcularCostoServicio();
    }

    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal()
        if (subtotal >= 500){
            return subtotal * 0.15;
        }else if (subtotal >= 200){
            return subtotal * 0.10;
        }else {
            return 0;
        }
    }

    calcularIva(): number{
        const baseImponible = this.calcularSubtotal() - this.calcularDescuento()
        return baseImponible * 0.15
    }

    calcularTotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIva();
    }

}

const ordenes: ServicioMesa[] = servicios.map(
    servicio => new ServicioMesa (
        servicio.mesa,
        servicio.cliente,
        servicio.tipo,
        servicio.horas,
        servicio.consumo
    )
)

const facturas = ordenes.map( orden =>( {
    mesa: orden.mesa,
    cliente: orden.cliente,
    consumo: orden.consumo,
    costoServicio: orden.calcularCostoServicio(),
    subTotal : orden.calcularSubtotal(),
    descuento : orden.calcularDescuento(),
    iva : orden.calcularIva(),
    total : orden.calcularTotal()
}))

console.table(facturas);
let contador : number = 1
let totalFacturasFor: number = 0;
let objetoMayor: any;

for (let factura of facturas){
    console.log("Factura número: ", contador);
    console.log("mesa: ", factura.mesa);
    console.log("cliente: ", factura.cliente);
    console.log("consumo: ", factura.consumo);
    console.log("Costo de servicio: ", factura.costoServicio);
    console.log("Subtotal: ", factura.subTotal);
    console.log("descuento: ", factura.descuento);
    console.log("Iva: ", factura.iva);
    console.log("total: ", factura.total);
    contador++;
    totalFacturasFor += factura.total
    if  (objetoMayor && factura.total > objetoMayor.total || !objetoMayor){
        objetoMayor = factura;
    }
}

const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("total de facturas: ", totalFacturas.toFixed(2))
console.log("total de facturas con for: ", totalFacturasFor.toFixed(2))
const promedioFacturacion: number = totalFacturas / facturas.length;
console.log(`Promedio de facturacion: ${promedioFacturacion.toFixed(2)} `)

const mayorFactura = facturas.reduce((mayor, actual)=>{
    if (actual.total > mayor.total){
        return actual;
    }else{
        return mayor
    }
})

console.log( "Factura con Mayor Monto: Mesa: ", mayorFactura.mesa, "Cliente: ", mayorFactura.cliente);
console.log( "Factura con Mayor Monto for: Mesa: ", objetoMayor.mesa, "Cliente: ", objetoMayor.cliente);

let contadorAlmuerzo: number = 0
let contadorCena: number = 0
let contadorBanquete: number = 0

for (let servicio of servicios){
    if(servicio.tipo == "almuerzo"){
        contadorAlmuerzo++
    }else if (servicio.tipo == "cena"){
        contadorCena++
    }else if (servicio.tipo == "banquete"){
        contadorBanquete++}
}
console.log("Total Servicio tipo Almuerzo ", contadorAlmuerzo)
console.log("Total Servicio tipo Cena ", contadorCena)
console.log("Total Servicio tipo Banquete ", contadorBanquete)

const mesasConDescuento = facturas.filter(factura => factura.descuento>0);
const reporteDescuentos = mesasConDescuento.map(
    factura =>({
        mesa: factura.mesa,
        cliente: factura.cliente,
        descuento: factura.descuento
    })
)

console.table(reporteDescuentos)
