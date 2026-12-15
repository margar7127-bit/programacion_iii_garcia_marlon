import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Marlon García!';
  }
  
  getHealth(): any {
  return{
    service: 'resistance-api',
    autor: 'Marlon García',
    version: '0.0.1'
  };
}
createRegistroAlumnos(): any{
  return{
    nombre: 'Koyi',
    apellido: 'Kabuto',
    carrera: 'Piloto'
  };
  
}


getUsuario(id: string): any{
  return{
    id:id,
    nombre: 'Koyi con ID',
    apellido: 'Kabuto',
    carrera: 'Piloto'
  };
  
}
getOrdenes(estado: string, pagado: string): any{
  return{
    estado: estado,
    pagado: pagado
  };
  
}

crearPerfil(data: any): any{
  return{
   mensaje: "Registro Incluido",
   nombre: data.nombre,
   apellido: data.apellido,
   edad: data.edad
  };
  
}

modificarPerfil(data: any, id: string): any{
  return{
   mensaje: "Registro Modificado",
   id: id,
   nombre: data.nombre,
   apellido: data.apellido,
   edad: data.edad
  };
  
}

modificarEdadPerfil(data: any, id: string): any{
  return{
   mensaje: "Registro Modificado",
   id: id,
   nombre: 'Jeyson Miguel',
   apellido: 'Zambrano Rodriguez ',
   edad: data.edad
  };
  
}

borrarPerfil( id: string): any{
  return{
   mensaje: "Registro Borrado Exitosamente",
   id: id,
   nombre: 'Jeyson Miguel',
   apellido: 'Zambrano Rodriguez ',
   edad: 70
  };
  
}
}

