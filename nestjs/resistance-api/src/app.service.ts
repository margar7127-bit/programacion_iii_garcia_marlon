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
}

