import { Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {
    saludar(nombre:string){
        return {
            mensaje: "Consulta Exitosa",
            saludo: "Hola estimado, " + nombre
        }
    }

    sumar(numero1:string, numero2:string){
        return {
            mensaje: "Suma Exitosa",
            saludo: Number(numero1) + Number(numero2)
        }
    }

    calculadora(body: any) : any{
        let numero1Number : number = Number(body.numero1);
        let numero2Number : number = Number(body.numero2);
        let resultado: number | null = null;

        if(body.operacion === "suma"){
            resultado = numero1Number + numero2Number;
        }else if(body.operacion === "resta"){
            resultado = numero1Number - numero2Number;
        }else if(body.operacion === "multiplicacion"){
            resultado = numero1Number * numero2Number;
        }else if(body.operacion === "division"){
            if(numero2Number !== 0){
                resultado = numero1Number / numero2Number;
            }
        }

        return {
            mensaje: "Calculadora Exitosa",
            resultado: resultado ? resultado : "Operacion no valida"
        }
    }

    tablaMultiplicar(numero: string, hasta:string):
     Array<{expresion: string; resultado: number}>
        {
            let numeroNumber: number=Number(numero);
            let hastaNumber: number=Number(hasta);

            const filas: Array<{expresion: string; resultado:number}>=[];
            for(let i=1;i<=hastaNumber;i++){
                filas.push(
                    {expresion: `${numeroNumber}x${i}`,
                    resultado: numeroNumber*i
                })
            }
            return filas;
        
    }
    
     promedio(numeros: number[]): any{
            let suma: number = 0;
            
            for(let i=0;i<numeros.length;i++){
                suma+=numeros[i];
            }

            return {
                mensaje : "Operacion exitosa",
                promedioCalculado: suma / numeros.length
            }
        
    }

    baseTriangulo(base:string, altura:string) : any{
        let baseNum : number = Number(base);
        let alturaNum : number = Number(altura);
        let area : number = (baseNum * alturaNum)/2

        return {
            mensaje: "Operacion exitosa",
            areaTriangulo : "El área del triángulo es " + area
        }


    }
    


}
